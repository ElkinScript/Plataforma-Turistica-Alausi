from django.contrib import admin
from django.utils.html import format_html
from django.db.models import Count, Avg
from .models import Category, TourismProvider, TourismService, ContactMessage, ServiceReview


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    """
    Administración de categorías de servicios turísticos
    """
    list_display = ['name', 'slug', 'icon', 'service_count', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['name']

    def service_count(self, obj):
        """Contar servicios por categoría"""
        count = obj.services.count()
        return format_html(
            '<span style="background-color: #007bff; color: white; padding: 2px 8px; '
            'border-radius: 10px;">{}</span>',
            count
        )

    service_count.short_description = 'Servicios'


@admin.register(TourismProvider)
class TourismProviderAdmin(admin.ModelAdmin):
    """
    Administración de prestadores de servicios turísticos
    """
    list_display = [
        'business_name',
        'user_link',
        'star_rating_display',
        'is_categorized',
        'num_employees',
        'service_count',
        'status_badges',
        'created_at'
    ]
    list_filter = [
        'is_verified',
        'is_active',
        'is_categorized',
        'star_rating',
        'created_at'
    ]
    search_fields = [
        'business_name',
        'ruc',
        'user__username',
        'user__email',
        'address'
    ]
    prepopulated_fields = {'slug': ('business_name',)}
    ordering = ['-created_at']

    fieldsets = (
        ('Información del Negocio', {
            'fields': ('user', 'business_name', 'slug', 'ruc', 'description')
        }),
        ('Ubicación', {
            'fields': ('address', 'latitude', 'longitude')
        }),
        ('Categorización', {
            'fields': ('star_rating', 'is_categorized')
        }),
        ('Contacto', {
            'fields': ('contact_phone', 'contact_email', 'website')
        }),
        ('Redes Sociales', {
            'fields': ('facebook_url', 'instagram_url', 'tiktok_url', 'twitter_url'),
            'classes': ('collapse',)
        }),
        ('Imágenes', {
            'fields': ('logo', 'cover_image')
        }),
        ('Información Adicional', {
            'fields': ('num_employees',)
        }),
        ('Estado', {
            'fields': ('is_verified', 'is_active')
        }),
        ('Fechas', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

    readonly_fields = ['created_at', 'updated_at']

    def user_link(self, obj):
        """Link al usuario propietario"""
        return format_html(
            '<a href="/admin/accounts/user/{}/change/">{}</a>',
            obj.user.id,
            obj.user.username
        )

    user_link.short_description = 'Usuario'

    def star_rating_display(self, obj):
        """Mostrar calificación con estrellas"""
        if obj.star_rating:
            stars = '⭐' * obj.star_rating
            return format_html('<span title="{} estrellas">{}</span>', obj.star_rating, stars)
        return '—'

    star_rating_display.short_description = 'Calificación'

    def service_count(self, obj):
        """Contar servicios del prestador"""
        count = obj.services.count()
        return format_html(
            '<span style="background-color: #17a2b8; color: white; padding: 2px 8px; '
            'border-radius: 10px;">{}</span>',
            count
        )

    service_count.short_description = 'Servicios'

    def status_badges(self, obj):
        """Badges de estado"""
        badges = []
        if obj.is_verified:
            badges.append('<span style="background-color: #28a745; color: white; '
                          'padding: 2px 6px; border-radius: 3px; margin-right: 3px;">✓ Verificado</span>')
        if obj.is_active:
            badges.append('<span style="background-color: #007bff; color: white; '
                          'padding: 2px 6px; border-radius: 3px;">● Activo</span>')
        else:
            badges.append('<span style="background-color: #6c757d; color: white; '
                          'padding: 2px 6px; border-radius: 3px;">○ Inactivo</span>')
        return format_html(''.join(badges))

    status_badges.short_description = 'Estado'


@admin.register(TourismService)
class TourismServiceAdmin(admin.ModelAdmin):
    """
    Administración de servicios turísticos
    """
    list_display = [
        'title',
        'provider_link',
        'category',
        'price_display',
        'views_count',
        'status_badges',
        'created_at'
    ]
    list_filter = [
        'is_available',
        'is_featured',
        'category',
        'created_at'
    ]
    search_fields = [
        'title',
        'description',
        'provider__business_name'
    ]
    prepopulated_fields = {'slug': ('title',)}
    ordering = ['-created_at']

    fieldsets = (
        ('Información Básica', {
            'fields': ('provider', 'category', 'title', 'slug', 'description')
        }),
        ('Precio y Capacidad', {
            'fields': ('price', 'capacity', 'duration_hours')
        }),
        ('Imágenes', {
            'fields': ('main_image', 'image_2', 'image_3')
        }),
        ('Disponibilidad', {
            'fields': ('is_available', 'is_featured')
        }),
        ('Métricas', {
            'fields': ('views_count',)
        }),
        ('Fechas', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

    readonly_fields = ['views_count', 'created_at', 'updated_at']

    def provider_link(self, obj):
        """Link al prestador"""
        return format_html(
            '<a href="/admin/tourism/tourismprovider/{}/change/">{}</a>',
            obj.provider.id,
            obj.provider.business_name
        )

    provider_link.short_description = 'Prestador'

    def price_display(self, obj):
        """Formato de precio"""
        return format_html(
            '<strong style="color: #28a745;">${:,.2f}</strong>',
            obj.price
        )

    price_display.short_description = 'Precio'

    def status_badges(self, obj):
        """Badges de estado"""
        badges = []
        if obj.is_available:
            badges.append('<span style="background-color: #28a745; color: white; '
                          'padding: 2px 6px; border-radius: 3px; margin-right: 3px;">✓ Disponible</span>')
        else:
            badges.append('<span style="background-color: #dc3545; color: white; '
                          'padding: 2px 6px; border-radius: 3px; margin-right: 3px;">✗ No Disponible</span>')

        if obj.is_featured:
            badges.append('<span style="background-color: #ffc107; color: black; '
                          'padding: 2px 6px; border-radius: 3px;">★ Destacado</span>')

        return format_html(''.join(badges))

    status_badges.short_description = 'Estado'


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    """
    Administración de mensajes de contacto
    """
    list_display = [
        'name',
        'email',
        'service_link',
        'is_read_badge',
        'created_at'
    ]
    list_filter = ['is_read', 'created_at']
    search_fields = [
        'name',
        'email',
        'message',
        'service__title'
    ]
    ordering = ['-created_at']

    fieldsets = (
        ('Información del Contacto', {
            'fields': ('name', 'email', 'phone')
        }),
        ('Servicio', {
            'fields': ('service',)
        }),
        ('Mensaje', {
            'fields': ('message',)
        }),
        ('Estado', {
            'fields': ('is_read',)
        }),
        ('Fecha', {
            'fields': ('created_at',)
        }),
    )

    readonly_fields = ['created_at']

    def service_link(self, obj):
        """Link al servicio"""
        return format_html(
            '<a href="/admin/tourism/tourismservice/{}/change/">{}</a>',
            obj.service.id,
            obj.service.title
        )

    service_link.short_description = 'Servicio'

    def is_read_badge(self, obj):
        """Badge de leído/no leído"""
        if obj.is_read:
            return format_html(
                '<span style="background-color: #28a745; color: white; '
                'padding: 3px 8px; border-radius: 3px;">✓ Leído</span>'
            )
        return format_html(
            '<span style="background-color: #ffc107; color: black; '
            'padding: 3px 8px; border-radius: 3px;">● Nuevo</span>'
        )

    is_read_badge.short_description = 'Estado'

    actions = ['mark_as_read', 'mark_as_unread']

    def mark_as_read(self, request, queryset):
        updated = queryset.update(is_read=True)
        self.message_user(request, f'{updated} mensaje(s) marcado(s) como leído(s).')

    mark_as_read.short_description = 'Marcar como leído'

    def mark_as_unread(self, request, queryset):
        updated = queryset.update(is_read=False)
        self.message_user(request, f'{updated} mensaje(s) marcado(s) como no leído(s).')

    mark_as_unread.short_description = 'Marcar como no leído'


@admin.register(ServiceReview)
class ServiceReviewAdmin(admin.ModelAdmin):
    """
    Administración de reseñas de servicios
    """
    list_display = [
        'user',
        'service_link',
        'rating_display',
        'is_approved_badge',
        'created_at'
    ]
    list_filter = ['rating', 'is_approved', 'created_at']
    search_fields = [
        'user__username',
        'service__title',
        'comment'
    ]
    ordering = ['-created_at']

    fieldsets = (
        ('Reseña', {
            'fields': ('user', 'service', 'rating', 'comment')
        }),
        ('Estado', {
            'fields': ('is_approved',)
        }),
        ('Fecha', {
            'fields': ('created_at',)
        }),
    )

    readonly_fields = ['created_at']

    def service_link(self, obj):
        """Link al servicio"""
        return format_html(
            '<a href="/admin/tourism/tourismservice/{}/change/">{}</a>',
            obj.service.id,
            obj.service.title
        )

    service_link.short_description = 'Servicio'

    def rating_display(self, obj):
        """Mostrar calificación con estrellas"""
        stars = '⭐' * obj.rating
        return format_html('<span title="{} estrellas">{}</span>', obj.rating, stars)

    rating_display.short_description = 'Calificación'

    def is_approved_badge(self, obj):
        """Badge de aprobado"""
        if obj.is_approved:
            return format_html(
                '<span style="background-color: #28a745; color: white; '
                'padding: 3px 8px; border-radius: 3px;">✓ Aprobado</span>'
            )
        return format_html(
            '<span style="background-color: #dc3545; color: white; '
            'padding: 3px 8px; border-radius: 3px;">✗ Pendiente</span>'
        )

    is_approved_badge.short_description = 'Estado'

    actions = ['approve_reviews', 'disapprove_reviews']

    def approve_reviews(self, request, queryset):
        updated = queryset.update(is_approved=True)
        self.message_user(request, f'{updated} reseña(s) aprobada(s).')

    approve_reviews.short_description = 'Aprobar reseñas'

    def disapprove_reviews(self, request, queryset):
        updated = queryset.update(is_approved=False)
        self.message_user(request, f'{updated} reseña(s) rechazada(s).')

    disapprove_reviews.short_description = 'Rechazar reseñas'