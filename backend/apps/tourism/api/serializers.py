from rest_framework import serializers
from apps.tourism.models import (
    Category,
    TourismProvider,
    TourismService,
    ContactMessage,
    ServiceReview
)
from apps.accounts.api.serializers import UserSerializer


class CategorySerializer(serializers.ModelSerializer):
    """
    Serializer para categorías de servicios turísticos
    """
    service_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'icon',
            'is_active',
            'service_count',
            'created_at'
        ]
        read_only_fields = ['id', 'slug', 'created_at']

    def get_service_count(self, obj):
        """Contar servicios activos en esta categoría"""
        return obj.services.filter(is_available=True).count()


class TourismProviderListSerializer(serializers.ModelSerializer):
    """
    Serializer para listar prestadores (información resumida)
    """
    owner_name = serializers.CharField(source='user.full_name', read_only=True)
    service_count = serializers.SerializerMethodField()

    class Meta:
        model = TourismProvider
        fields = [
            'id',
            'business_name',
            'slug',
            'description',
            'address',
            'star_rating',
            'is_categorized',
            'contact_phone',
            'contact_email',
            'logo',
            'is_verified',
            'is_active',
            'owner_name',
            'service_count',
            'created_at'
        ]
        read_only_fields = ['id', 'slug', 'created_at']

    def get_service_count(self, obj):
        """Contar servicios del prestador"""
        return obj.services.filter(is_available=True).count()


class TourismProviderDetailSerializer(serializers.ModelSerializer):
    """
    Serializer detallado para prestador individual
    """
    owner = UserSerializer(source='user', read_only=True)
    service_count = serializers.SerializerMethodField()
    has_location = serializers.ReadOnlyField()

    class Meta:
        model = TourismProvider
        fields = [
            'id',
            'user',
            'owner',
            'business_name',
            'slug',
            'ruc',
            'description',
            'address',
            'star_rating',
            'is_categorized',
            'contact_phone',
            'contact_email',
            'website',
            'facebook_url',
            'instagram_url',
            'tiktok_url',
            'twitter_url',
            'latitude',
            'longitude',
            'has_location',
            'logo',
            'cover_image',
            'num_employees',
            'is_verified',
            'is_active',
            'service_count',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'slug', 'user', 'created_at', 'updated_at']

    def get_service_count(self, obj):
        return obj.services.count()


class TourismProviderCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer para crear/actualizar prestadores
    """

    class Meta:
        model = TourismProvider
        fields = [
            'business_name',
            'ruc',
            'description',
            'address',
            'star_rating',
            'is_categorized',
            'contact_phone',
            'contact_email',
            'website',
            'facebook_url',
            'instagram_url',
            'tiktok_url',
            'twitter_url',
            'latitude',
            'longitude',
            'logo',
            'cover_image',
            'num_employees'
        ]

    def validate_ruc(self, value):
        """Validar RUC único"""
        instance = self.instance
        if instance and instance.ruc == value:
            return value

        if TourismProvider.objects.filter(ruc=value).exists():
            raise serializers.ValidationError("Este RUC ya está registrado.")

        if len(value) != 13:
            raise serializers.ValidationError("El RUC debe tener 13 dígitos.")

        return value


class ServiceReviewSerializer(serializers.ModelSerializer):
    """
    Serializer para reseñas de servicios
    """
    user_name = serializers.CharField(source='user.full_name', read_only=True)
    user_avatar = serializers.ImageField(source='user.avatar', read_only=True)

    class Meta:
        model = ServiceReview
        fields = [
            'id',
            'service',
            'user',
            'user_name',
            'user_avatar',
            'rating',
            'comment',
            'is_approved',
            'created_at'
        ]
        read_only_fields = ['id', 'user', 'created_at']


class TourismServiceListSerializer(serializers.ModelSerializer):
    """
    Serializer para listar servicios (información resumida)
    """
    provider_name = serializers.CharField(source='provider.business_name', read_only=True)
    provider_slug = serializers.CharField(source='provider.slug', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    average_rating = serializers.SerializerMethodField()

    class Meta:
        model = TourismService
        fields = [
            'id',
            'title',
            'slug',
            'description',
            'price',
            'main_image',
            'is_available',
            'is_featured',
            'capacity',
            'duration_hours',
            'views_count',
            'provider',
            'provider_name',
            'provider_slug',
            'category',
            'category_name',
            'category_slug',
            'average_rating',
            'created_at'
        ]
        read_only_fields = ['id', 'slug', 'views_count', 'created_at']

    def get_average_rating(self, obj):
        """Calcular promedio de calificaciones"""
        reviews = obj.reviews.filter(is_approved=True)
        if reviews.exists():
            return round(sum(r.rating for r in reviews) / reviews.count(), 1)
        return 0


class TourismServiceDetailSerializer(serializers.ModelSerializer):
    """
    Serializer detallado para servicio individual
    """
    provider = TourismProviderListSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    reviews = ServiceReviewSerializer(many=True, read_only=True)
    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()

    class Meta:
        model = TourismService
        fields = [
            'id',
            'provider',
            'category',
            'title',
            'slug',
            'description',
            'price',
            'main_image',
            'image_2',
            'image_3',
            'is_available',
            'is_featured',
            'capacity',
            'duration_hours',
            'views_count',
            'reviews',
            'average_rating',
            'total_reviews',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'slug', 'views_count', 'created_at', 'updated_at']

    def get_average_rating(self, obj):
        reviews = obj.reviews.filter(is_approved=True)
        if reviews.exists():
            return round(sum(r.rating for r in reviews) / reviews.count(), 1)
        return 0

    def get_total_reviews(self, obj):
        return obj.reviews.filter(is_approved=True).count()


class TourismServiceCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer para crear/actualizar servicios
    """

    class Meta:
        model = TourismService
        fields = [
            'category',
            'title',
            'description',
            'price',
            'main_image',
            'image_2',
            'image_3',
            'is_available',
            'is_featured',
            'capacity',
            'duration_hours'
        ]

    def validate_price(self, value):
        """Validar que el precio sea positivo"""
        if value < 0:
            raise serializers.ValidationError("El precio no puede ser negativo.")
        return value


class ContactMessageSerializer(serializers.ModelSerializer):
    """
    Serializer para mensajes de contacto
    """
    service_title = serializers.CharField(source='service.title', read_only=True)
    provider_name = serializers.CharField(source='service.provider.business_name', read_only=True)

    class Meta:
        model = ContactMessage
        fields = [
            'id',
            'service',
            'service_title',
            'provider_name',
            'name',
            'email',
            'phone',
            'message',
            'is_read',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    """
    Serializer para crear mensajes de contacto (sin autenticación)
    """

    class Meta:
        model = ContactMessage
        fields = [
            'service',
            'name',
            'email',
            'phone',
            'message'
        ]

    def validate_email(self, value):
        """Validar formato de email"""
        if not '@' in value:
            raise serializers.ValidationError("Email inválido.")
        return value