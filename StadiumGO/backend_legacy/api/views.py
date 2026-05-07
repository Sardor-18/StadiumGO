import decimal

from rest_framework import viewsets, permissions, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate, get_user_model
from django.db import transaction
from django.db.models import Sum
from django.shortcuts import get_object_or_404
from django.utils import timezone

from .models import Stadium, TimeSlot, Booking, Payment
from .serializers import (
    StadiumSerializer, TimeSlotSerializer, BookingSerializer,
    UserSerializer, RegisterSerializer, PaymentSerializer,
)
from .permissions import IsStadiumAdmin, IsStadiumOwner

User = get_user_model()


def _token_response(user):
    """Build a consistent {token, id, email, name, role} response."""
    refresh = RefreshToken.for_user(user)
    data = UserSerializer(user).data
    data['token'] = str(refresh.access_token)
    return data


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(_token_response(user), status=status.HTTP_201_CREATED)


class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '')

        if not email or not password:
            return Response(
                {'message': 'Email and password are required.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            user_obj = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {'message': 'Invalid email or password.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        user = authenticate(request, username=user_obj.username, password=password)
        if user is None:
            return Response(
                {'message': 'Invalid email or password.'},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(_token_response(user))


class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class StadiumViewSet(viewsets.ModelViewSet):
    queryset = Stadium.objects.all()
    serializer_class = StadiumSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'location']
    ordering_fields = ['price_per_hour']

    @action(detail=True, methods=['get'])
    def slots(self, request, pk=None):
        stadium = self.get_object()
        slots = TimeSlot.objects.filter(stadium=stadium, is_booked=False)
        serializer = TimeSlotSerializer(slots, many=True)
        return Response(serializer.data)


class TimeSlotViewSet(viewsets.ModelViewSet):
    queryset = TimeSlot.objects.all()
    serializer_class = TimeSlotSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.OrderingFilter]

    def get_queryset(self):
        queryset = TimeSlot.objects.all()
        stadium_id = self.request.query_params.get('stadium')
        if stadium_id:
            queryset = queryset.filter(stadium_id=stadium_id)
        return queryset


class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role == 'SUPER_ADMIN':
            return Booking.objects.all()
        return Booking.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['post'])
    def book(self, request):
        slot_id = request.data.get('time_slot')
        if not slot_id:
            return Response({'error': 'Time slot ID required'}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            slot = get_object_or_404(TimeSlot, id=slot_id)
            if slot.is_booked:
                return Response({'error': 'Slot already booked'}, status=status.HTTP_400_BAD_REQUEST)

            duration = (slot.end_time - slot.start_time).total_seconds() / 3600
            price = slot.stadium.price_per_hour * decimal.Decimal(str(duration))

            booking = Booking.objects.create(
                user=request.user,
                stadium=slot.stadium,
                time_slot=slot,
                total_price=price,
                status='PENDING',
            )

            slot.is_booked = True
            slot.save()

            return Response(BookingSerializer(booking).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['post'])
    def pay(self, request, pk=None):
        booking = self.get_object()
        if booking.payment_status == 'PAID':
            return Response({'message': 'Already paid'}, status=status.HTTP_200_OK)

        Payment.objects.create(
            booking=booking,
            amount=booking.total_price,
            transaction_id=f"tx_{booking.id}_mock",
            status='COMPLETED',
        )

        booking.status = 'CONFIRMED'
        booking.payment_status = 'PAID'
        booking.save()

        return Response({
            'status': 'Payment successful',
            'booking_status': 'CONFIRMED',
            'payment_status': 'PAID',
        })


# --- Admin ViewSets ---

class AdminStadiumViewSet(viewsets.ModelViewSet):
    serializer_class = StadiumSerializer
    permission_classes = [IsStadiumAdmin]

    def get_queryset(self):
        return Stadium.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class AdminTimeSlotViewSet(viewsets.ModelViewSet):
    serializer_class = TimeSlotSerializer
    permission_classes = [IsStadiumAdmin]

    def get_queryset(self):
        return TimeSlot.objects.filter(stadium__owner=self.request.user)


class AdminBookingViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [IsStadiumAdmin]

    def get_queryset(self):
        return Booking.objects.filter(stadium__owner=self.request.user)


class AdminStatisticsView(APIView):
    permission_classes = [IsStadiumAdmin]

    def get(self, request):
        user = request.user
        today = timezone.now().date()
        month_start = today.replace(day=1)

        stadiums = Stadium.objects.filter(owner=user)
        bookings = Booking.objects.filter(stadium__in=stadiums)

        total_bookings = bookings.count()
        today_revenue = (
            bookings
            .filter(booking_date__date=today, payment_status='PAID')
            .aggregate(Sum('total_price'))['total_price__sum'] or 0
        )
        monthly_revenue = (
            bookings
            .filter(booking_date__date__gte=month_start, payment_status='PAID')
            .aggregate(Sum('total_price'))['total_price__sum'] or 0
        )

        platform_commission = float(monthly_revenue) * 0.1

        return Response({
            'today_revenue': float(today_revenue),
            'monthly_revenue': float(monthly_revenue),
            'total_bookings': total_bookings,
            'platform_commission': round(platform_commission, 2),
            'net_income': round(float(monthly_revenue) - platform_commission, 2),
        })
