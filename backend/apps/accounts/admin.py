from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.html import format_html
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = [
        'username',
        'email',
        'user_type_badge',
        'full_name',
        'phone',
        'is_staff',
        'is_active',
        'created_at'
    ]
    list_filter = ['user_type', 'is_staff', 'is_active', 'created_at']
    search_fields = ['username', 'email', 'first_name', 'last_name', 'phone']
    ordering = ['-created_at']

    fieldsets = BaseUserAdmin.fieldsets + (
        ('Información Adicional', {
            'fields': ('user_type', 'phone', 'avatar')
        }),
        ('Fechas Importantes', {
            'fields': ('created_at', 'updated_at')
        }),
    )

    readonly_fields = ['created_at', 'updated_at']

    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Información Adicional', {
            'fields': ('user_type', 'phone', 'email', 'first_name', 'last_name')
        }),
    )

    def user_type_badge(self, obj):
        colors = {
            'prestador': '#28a745',
            'visitante': '#007bff',
            'admin': '#dc3545'
        }
        color = colors.get(obj.user_type, '#6c757d')
        return format_html(
            '<span style="background-color: {}; color: white; padding: 3px 10px; '
            'border-radius: 3px; font-weight: bold;">{}</span>',
            color,
            obj.get_user_type_display()
        )

    user_type_badge.short_description = 'Tipo de Usuario'

    def full_name(self, obj):
        return obj.full_name

    full_name.short_description = 'Nombre Completo'
