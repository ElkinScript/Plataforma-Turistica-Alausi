# python
from django.core.management.base import BaseCommand
from apps.tourism.models import Category


class Command(BaseCommand):
    help = 'Carga datos iniciales basados en el estudio de Alausí'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING('Cargando datos iniciales...'))

        categories = [
            {
                'name': 'Alimentos y Bebidas',
                'description': 'Restaurantes, cafeterías y servicios gastronómicos (67% según estudio)',
                'icon': 'fa-utensils'
            },
            {
                'name': 'Hospedaje',
                'description': 'Hoteles, hostales y alojamientos turísticos (17.3% según estudio)',
                'icon': 'fa-bed'
            },
            {
                'name': 'Guianza Turística',
                'description': 'Servicios de guías turísticos y tours',
                'icon': 'fa-route'
            },
            {
                'name': 'Entretenimiento',
                'description': 'Actividades recreativas y entretenimiento nocturno',
                'icon': 'fa-music'
            },
            {
                'name': 'Transporte Turístico',
                'description': 'Servicios de transporte y traslados',
                'icon': 'fa-bus'
            },
            {
                'name': 'Turismo Comunitario',
                'description': 'Experiencias con comunidades locales',
                'icon': 'fa-users'
            },
            {
                'name': 'Turismo de Aventura',
                'description': 'Actividades de aventura y deportes extremos',
                'icon': 'fa-hiking'
            },
        ]

        created_count = 0
        existing_count = 0

        for data in categories:
            obj, created = Category.objects.get_or_create(
                name=data['name'],
                defaults={'description': data['description'], 'icon': data['icon']}
            )
            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f'✓ Categoría creada: {obj.name}'))
            else:
                existing_count += 1
                self.stdout.write(self.style.WARNING(f'○ Categoría ya existe: {obj.name}'))

        self.stdout.write(self.style.SUCCESS('✅ Proceso completado'))
        self.stdout.write(self.style.SUCCESS(f'   Nuevas: {created_count}'))
        self.stdout.write(self.style.SUCCESS(f'   Existentes: {existing_count}'))
