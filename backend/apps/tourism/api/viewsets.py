from rest_framework import viewsets, status, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q, Avg
from django_filters.rest_framework import DjangoFilterBackend

from apps.tourism.models import (
    Category,
    TourismProvider,
    TourismService,
    ContactMessage,
    ServiceReview
)
from .serializers import (
    CategorySerializer,
    TourismProviderListSerializer,
    TourismProviderDetailSerializer,
    TourismProviderCreateUpdateSerializer,
    TourismServiceListSerializer,
    TourismServiceDetailSerializer,
    TourismServiceCreateUpdateSerializer,
    ContactMessageSerializer,
    ContactMessageCreateSerializer,
    ServiceReviewSerializer
)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet para categorías (solo lectura)
    """
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class TourismProviderViewSet(viewsets.ModelViewSet):
    """
    ViewSet para prestadores de servicios turísticos
    """
    queryset = TourismProvider.objects.filter(is_active=True)
    serializer_class = TourismProviderListSerializer  # ← SERIALIZER POR DEFECTO
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['is_verified', 'is_categorized', 'star_rating']
    search_fields = ['business_name', 'description', 'address']
    ordering_fields = ['created_at', 'business_name', 'star_rating']
    ordering = ['-created_at']

    def get_serializer_class(self):
        """Seleccionar serializer según la acción"""
        if self.action == 'list':
            return TourismProviderListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return TourismProviderCreateUpdateSerializer
        return TourismProviderDetailSerializer

    def get_permissions(self):
        """Solo prestadores pueden crear/editar"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        """Asignar el usuario actual como owner"""
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def my_profile(self, request):
        """
        Obtener perfil del prestador del usuario actual
        GET /api/providers/my_profile/
        """
        try:
            provider = request.user.provider_profile
            serializer = TourismProviderDetailSerializer(provider)
            return Response(serializer.data)
        except TourismProvider.DoesNotExist:
            return Response({
                'error': 'No tienes un perfil de prestador creado.'
            }, status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['get'])
    def services(self, request, slug=None):
        """
        Listar servicios de un prestador específico
        GET /api/providers/{slug}/services/
        """
        provider = self.get_object()
        services = provider.services.filter(is_available=True)
        serializer = TourismServiceListSerializer(services, many=True)
        return Response(serializer.data)


class TourismServiceViewSet(viewsets.ModelViewSet):
    """
    ViewSet para servicios turísticos
    """
    queryset = TourismService.objects.filter(is_available=True).select_related('provider', 'category')
    serializer_class = TourismServiceListSerializer  # ← SERIALIZER POR DEFECTO
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'provider', 'is_featured']
    search_fields = ['title', 'description', 'provider__business_name']
    ordering_fields = ['created_at', 'price', 'views_count', 'title']
    ordering = ['-created_at']

    def get_serializer_class(self):
        """Seleccionar serializer según la acción"""
        if self.action == 'list':
            return TourismServiceListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return TourismServiceCreateUpdateSerializer
        return TourismServiceDetailSerializer

    def get_permissions(self):
        """Solo el prestador owner puede editar"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def retrieve(self, request, *args, **kwargs):
        """Incrementar contador de vistas al ver detalle"""
        instance = self.get_object()
        instance.increment_views()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def perform_create(self, serializer):
        """Asignar el prestador del usuario actual"""
        try:
            provider = self.request.user.provider_profile
            serializer.save(provider=provider)
        except TourismProvider.DoesNotExist:
            raise ValidationError({
                'error': 'Debes crear un perfil de prestador primero.'
            })

    @action(detail=False, methods=['get'])
    def featured(self, request):
        """
        Servicios destacados
        GET /api/services/featured/
        """
        services = self.queryset.filter(is_featured=True)[:6]
        serializer = TourismServiceListSerializer(services, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def popular(self, request):
        """
        Servicios más vistos
        GET /api/services/popular/
        """
        services = self.queryset.order_by('-views_count')[:6]
        serializer = TourismServiceListSerializer(services, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def add_review(self, request, slug=None):
        """
        Agregar reseña a un servicio
        POST /api/services/{slug}/add_review/
        """
        service = self.get_object()

        # Verificar si ya tiene reseña
        if ServiceReview.objects.filter(service=service, user=request.user).exists():
            return Response({
                'error': 'Ya has dejado una reseña para este servicio.'
            }, status=status.HTTP_400_BAD_REQUEST)

        serializer = ServiceReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(service=service, user=request.user)

        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ContactMessageViewSet(viewsets.ModelViewSet):
    """
    ViewSet para mensajes de contacto
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer  # ← SERIALIZER POR DEFECTO
    permission_classes = [permissions.AllowAny]

    def get_serializer_class(self):
        if self.action == 'create':
            return ContactMessageCreateSerializer
        return ContactMessageSerializer

    def get_queryset(self):
        """Filtrar mensajes por prestador si está autenticado"""
        if self.request.user.is_authenticated and hasattr(self.request.user, 'provider_profile'):
            provider = self.request.user.provider_profile
            return ContactMessage.objects.filter(service__provider=provider)
        return ContactMessage.objects.none()

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def mark_read(self, request, pk=None):
        """
        Marcar mensaje como leído
        POST /api/messages/{id}/mark_read/
        """
        message = self.get_object()
        message.is_read = True
        message.save()
        serializer = self.get_serializer(message)
        return Response(serializer.data)


class ServiceReviewViewSet(viewsets.ModelViewSet):
    """
    ViewSet para reseñas de servicios
    """
    queryset = ServiceReview.objects.filter(is_approved=True)
    serializer_class = ServiceReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        """Solo usuarios autenticados pueden crear reseñas"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        """Asignar el usuario actual a la reseña"""
        serializer.save(user=self.request.user)