from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    UserViewSet, StadiumViewSet, TimeSlotViewSet, BookingViewSet,
    AdminStadiumViewSet, AdminTimeSlotViewSet, AdminBookingViewSet,
    AdminStatisticsView,
    RegisterView, LoginView, ProfileView,
)

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'stadiums', StadiumViewSet)
router.register(r'timeslots', TimeSlotViewSet)
router.register(r'bookings', BookingViewSet, basename='booking')

router.register(r'admin/stadium', AdminStadiumViewSet, basename='admin-stadium')
router.register(r'admin/timeslots', AdminTimeSlotViewSet, basename='admin-timeslots')
router.register(r'admin/bookings', AdminBookingViewSet, basename='admin-bookings')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/profile/', ProfileView.as_view(), name='profile'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('admin/statistics/', AdminStatisticsView.as_view(), name='admin-statistics'),
]
