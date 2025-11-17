from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils.text import slugify


class Category(models.Model):
    name = models.CharField(
        max_length=100,
        unique=True,
        verbose_name='Nombre de Categoría'
    )
    slug = models.SlugField(
        max_length=100,
        unique=True,
        blank=True,
        verbose_name='Slug'
    )
    description = models.TextField(
        blank=True,
        verbose_name='Descripción'
    )
    icon = models.CharField(
        max_length=50,
        blank=True,
        help_text='Clase de icono (ej: fa-utensils, fa-bed)',
        verbose_name='Icono'
    )
    is_active = models.BooleanField(
        default=True,
        verbose_name='Activo'
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de Creación')

    class Meta:
        verbose_name = 'Categoría'
        verbose_name_plural = 'Categorías'
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class TourismProvider(models.Model):
    STAR_CHOICES = [
        (1, '⭐ 1 Estrella'),
        (2, '⭐⭐ 2 Estrellas'),
        (3, '⭐⭐⭐ 3 Estrellas'),
        (4, '⭐⭐⭐⭐ 4 Estrellas'),
        (5, '⭐⭐⭐⭐⭐ 5 Estrellas'),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='provider_profile',
        verbose_name='Usuario'
    )
    business_name = models.CharField(
        max_length=200,
        verbose_name='Nombre del Negocio'
    )
    slug = models.SlugField(
        max_length=200,
        unique=True,
        blank=True,
        verbose_name='Slug'
    )
    ruc = models.CharField(
        max_length=13,
        unique=True,
        help_text="RUC del negocio (13 dígitos)",
        verbose_name='RUC'
    )
    description = models.TextField(verbose_name='Descripción del Negocio')
    address = models.CharField(max_length=300, verbose_name='Dirección')

    star_rating = models.IntegerField(
        choices=STAR_CHOICES,
        null=True,
        blank=True,
        help_text="Categorización del establecimiento",
        verbose_name='Calificación'
    )
    is_categorized = models.BooleanField(
        default=False,
        verbose_name='¿Está Categorizado?'
    )

    contact_phone = models.CharField(max_length=15, verbose_name='Teléfono de Contacto')
    contact_email = models.EmailField(verbose_name='Email de Contacto')
    website = models.URLField(blank=True, null=True, verbose_name='Sitio Web')

    facebook_url = models.URLField(blank=True, null=True, verbose_name='Facebook')
    instagram_url = models.URLField(blank=True, null=True, verbose_name='Instagram')
    tiktok_url = models.URLField(blank=True, null=True, verbose_name='TikTok')
    twitter_url = models.URLField(blank=True, null=True, verbose_name='X (Twitter)')

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
        help_text='Latitud (ej: -2.195242)',
        verbose_name='Latitud'
    )
    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
        help_text='Longitud (ej: -78.846916)',
        verbose_name='Longitud'
    )

    logo = models.ImageField(
        upload_to='providers/logos/',
        blank=True,
        null=True,
        verbose_name='Logo del Negocio'
    )
    cover_image = models.ImageField(
        upload_to='providers/covers/',
        blank=True,
        null=True,
        verbose_name='Imagen de Portada'
    )

    num_employees = models.IntegerField(
        default=1,
        validators=[MinValueValidator(1)],
        help_text="Número de empleados",
        verbose_name='Número de Empleados'
    )

    is_verified = models.BooleanField(
        default=False,
        verbose_name='Verificado'
    )
    is_active = models.BooleanField(
        default=True,
        verbose_name='Activo'
    )

    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de Registro')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Última Actualización')

    class Meta:
        verbose_name = 'Prestador Turístico'
        verbose_name_plural = 'Prestadores Turísticos'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.business_name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.business_name

    @property
    def has_location(self):
        return self.latitude is not None and self.longitude is not None


class TourismService(models.Model):
    provider = models.ForeignKey(
        TourismProvider,
        on_delete=models.CASCADE,
        related_name='services',
        verbose_name='Prestador'
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='services',
        verbose_name='Categoría'
    )

    title = models.CharField(max_length=200, verbose_name='Título del Servicio')
    slug = models.SlugField(max_length=200, unique=True, blank=True, verbose_name='Slug')
    description = models.TextField(verbose_name='Descripción')

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)],
        help_text="Precio en USD",
        verbose_name='Precio (USD)'
    )

    main_image = models.ImageField(
        upload_to='services/images/',
        verbose_name='Imagen Principal'
    )
    image_2 = models.ImageField(
        upload_to='services/images/',
        blank=True,
        null=True,
        verbose_name='Imagen 2'
    )
    image_3 = models.ImageField(
        upload_to='services/images/',
        blank=True,
        null=True,
        verbose_name='Imagen 3'
    )

    is_available = models.BooleanField(
        default=True,
        verbose_name='Disponible'
    )
    capacity = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1)],
        help_text="Capacidad máxima (personas)",
        verbose_name='Capacidad'
    )

    duration_hours = models.DecimalField(
        max_digits=4,
        decimal_places=1,
        null=True,
        blank=True,
        help_text="Duración en horas",
        verbose_name='Duración (horas)'
    )

    views_count = models.IntegerField(
        default=0,
        verbose_name='Número de Visitas'
    )

    is_featured = models.BooleanField(
        default=False,
        verbose_name='Destacado'
    )

    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de Creación')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Última Actualización')

    class Meta:
        verbose_name = 'Servicio Turístico'
        verbose_name_plural = 'Servicios Turísticos'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['is_available']),
            models.Index(fields=['-views_count']),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(f"{self.title}-{self.provider.business_name}")
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} - {self.provider.business_name}"

    def increment_views(self):
        self.views_count += 1
        self.save(update_fields=['views_count'])


class ContactMessage(models.Model):
    service = models.ForeignKey(
        TourismService,
        on_delete=models.CASCADE,
        related_name='messages',
        verbose_name='Servicio'
    )
    name = models.CharField(max_length=100, verbose_name='Nombre')
    email = models.EmailField(verbose_name='Email')
    phone = models.CharField(max_length=15, blank=True, verbose_name='Teléfono')
    message = models.TextField(verbose_name='Mensaje')

    is_read = models.BooleanField(default=False, verbose_name='Leído')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha de Envío')

    class Meta:
        verbose_name = 'Mensaje de Contacto'
        verbose_name_plural = 'Mensajes de Contacto'
        ordering = ['-created_at']

    def __str__(self):
        return f"Mensaje de {self.name} para {self.service.title}"


class ServiceReview(models.Model):
    service = models.ForeignKey(
        TourismService,
        on_delete=models.CASCADE,
        related_name='reviews',
        verbose_name='Servicio'
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='reviews',
        verbose_name='Usuario'
    )
    rating = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        verbose_name='Calificación'
    )
    comment = models.TextField(verbose_name='Comentario')
    is_approved = models.BooleanField(default=True, verbose_name='Aprobado')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Fecha')

    class Meta:
        verbose_name = 'Reseña'
        verbose_name_plural = 'Reseñas'
        ordering = ['-created_at']
        unique_together = ['service', 'user']

    def __str__(self):
        return f"{self.user.username} - {self.service.title} ({self.rating}⭐)"
