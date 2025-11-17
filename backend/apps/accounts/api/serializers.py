from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from apps.tourism.models import TourismProvider

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """
    Serializer básico de usuario
    """
    full_name = serializers.ReadOnlyField()

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'full_name',
            'user_type',
            'phone',
            'avatar',
            'is_active',
            'date_joined',
            'created_at'
        ]
        read_only_fields = ['id', 'date_joined', 'created_at']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Serializer para registro de nuevos usuarios
    """
    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password],
        style={'input_type': 'password'}
    )
    password2 = serializers.CharField(
        write_only=True,
        required=True,
        style={'input_type': 'password'},
        label='Confirmar Contraseña'
    )

    class Meta:
        model = User
        fields = [
            'username',
            'email',
            'password',
            'password2',
            'first_name',
            'last_name',
            'user_type',
            'phone'
        ]
        extra_kwargs = {
            'first_name': {'required': True},
            'last_name': {'required': True},
            'email': {'required': True}
        }

    def validate(self, attrs):
        """Validar que las contraseñas coincidan"""
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({
                "password": "Las contraseñas no coinciden."
            })
        return attrs

    def validate_email(self, value):
        """Validar que el email no esté registrado"""
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Este email ya está registrado.")
        return value

    def create(self, validated_data):
        """Crear usuario con contraseña encriptada"""
        validated_data.pop('password2')
        password = validated_data.pop('password')

        user = User.objects.create(**validated_data)
        user.set_password(password)
        user.save()

        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """
    Serializer detallado del perfil de usuario
    Incluye información del prestador si es aplicable
    """
    full_name = serializers.ReadOnlyField()
    is_provider = serializers.SerializerMethodField()
    provider_info = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'full_name',
            'user_type',
            'phone',
            'avatar',
            'is_active',
            'is_provider',
            'provider_info',
            'date_joined',
            'created_at',
            'updated_at'
        ]
        read_only_fields = [
            'id',
            'username',
            'date_joined',
            'created_at',
            'updated_at',
            'is_provider'
        ]

    def get_is_provider(self, obj):
        """Verificar si el usuario tiene perfil de prestador"""
        return hasattr(obj, 'provider_profile')

    def get_provider_info(self, obj):
        """Obtener información básica del prestador si existe"""
        if hasattr(obj, 'provider_profile'):
            provider = obj.provider_profile
            return {
                'id': provider.id,
                'business_name': provider.business_name,
                'slug': provider.slug,
                'is_verified': provider.is_verified,
                'is_active': provider.is_active
            }
        return None


class ChangePasswordSerializer(serializers.Serializer):
    """
    Serializer para cambio de contraseña
    """
    old_password = serializers.CharField(
        required=True,
        write_only=True,
        style={'input_type': 'password'}
    )
    new_password = serializers.CharField(
        required=True,
        write_only=True,
        validators=[validate_password],
        style={'input_type': 'password'}
    )
    new_password2 = serializers.CharField(
        required=True,
        write_only=True,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        """Validar que las nuevas contraseñas coincidan"""
        if attrs['new_password'] != attrs['new_password2']:
            raise serializers.ValidationError({
                "new_password": "Las contraseñas no coinciden."
            })
        return attrs

    def validate_old_password(self, value):
        """Validar que la contraseña actual sea correcta"""
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("La contraseña actual es incorrecta.")
        return value