from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Stadium, TimeSlot, Booking, Payment

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'name']

    def get_name(self, obj):
        full = f"{obj.first_name} {obj.last_name}".strip()
        return full if full else obj.username


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    role = serializers.CharField(default='USER')

    ROLE_MAP = {
        'CUSTOMER': 'USER',
        'USER': 'USER',
        'OWNER': 'STADIUM_ADMIN',
        'STADIUM_ADMIN': 'STADIUM_ADMIN',
        'SUPER_ADMIN': 'SUPER_ADMIN',
    }

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def validate_role(self, value):
        mapped = self.ROLE_MAP.get(value.upper())
        if not mapped:
            raise serializers.ValidationError(f"Invalid role. Choose from: {', '.join(self.ROLE_MAP.keys())}")
        return mapped

    def create(self, validated_data):
        name_parts = validated_data['name'].split(' ', 1)
        first_name = name_parts[0]
        last_name = name_parts[1] if len(name_parts) > 1 else ''

        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name,
            role=validated_data['role'],
        )
        return user


class StadiumSerializer(serializers.ModelSerializer):
    owner_details = UserSerializer(source='owner', read_only=True)

    class Meta:
        model = Stadium
        fields = '__all__'
        read_only_fields = ['owner']


class TimeSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimeSlot
        fields = '__all__'


class BookingSerializer(serializers.ModelSerializer):
    user_details = UserSerializer(source='user', read_only=True)
    stadium_details = StadiumSerializer(source='stadium', read_only=True)
    time_slot_details = TimeSlotSerializer(source='time_slot', read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'
