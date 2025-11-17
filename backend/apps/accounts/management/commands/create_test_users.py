from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.tourism.models import TourismProvider, Category, TourismService
from decimal import Decimal

User = get_user_model()


class Command(BaseCommand):
    help = 'Crea usuarios y datos de prueba para el sistema'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING('Creando usuarios de prueba...'))

        # ============================================
        # CREAR USUARIOS
        # ============================================

        # Crear visitante
        visitante, created = User.objects.get_or_create(
            username='visitante',
            defaults={
                'email': 'visitante@test.com',
                'first_name': 'Juan',
                'last_name': 'Pérez',
                'user_type': 'visitante',
                'phone': '0987654321'
            }
        )
        if created:
            visitante.set_password('visitante123')
            visitante.save()
            self.stdout.write(self.style.SUCCESS('✓ Visitante creado: visitante / visitante123'))
        else:
            self.stdout.write(self.style.WARNING('○ Visitante ya existe'))

        # Crear prestador 1
        prestador1, created = User.objects.get_or_create(
            username='prestador1',
            defaults={
                'email': 'prestador1@test.com',
                'first_name': 'María',
                'last_name': 'González',
                'user_type': 'prestador',
                'phone': '0998765432'
            }
        )
        if created:
            prestador1.set_password('prestador123')
            prestador1.save()
            self.stdout.write(self.style.SUCCESS('✓ Prestador 1 creado: prestador1 / prestador123'))
        else:
            self.stdout.write(self.style.WARNING('○ Prestador 1 ya existe'))

        # Crear prestador 2
        prestador2, created = User.objects.get_or_create(
            username='prestador2',
            defaults={
                'email': 'prestador2@test.com',
                'first_name': 'Carlos',
                'last_name': 'Ramírez',
                'user_type': 'prestador',
                'phone': '0987612345'
            }
        )
        if created:
            prestador2.set_password('prestador123')
            prestador2.save()
            self.stdout.write(self.style.SUCCESS('✓ Prestador 2 creado: prestador2 / prestador123'))
        else:
            self.stdout.write(self.style.WARNING('○ Prestador 2 ya existe'))

        # ============================================
        # CREAR PERFILES DE PRESTADORES
        # ============================================

        self.stdout.write(self.style.WARNING('\nCreando perfiles de prestadores...'))

        # Perfil prestador 1
        provider1, created = TourismProvider.objects.get_or_create(
            user=prestador1,
            defaults={
                'business_name': 'Restaurante El Ferrocarril',
                'ruc': '1234567890001',
                'description': 'Restaurante tradicional ecuatoriano con vista al ferrocarril histórico de Alausí. Ofrecemos platos típicos preparados con ingredientes locales.',
                'address': 'Av. 5 de Junio y García Moreno, Alausí',
                'star_rating': 4,
                'is_categorized': True,
                'contact_phone': '032930123',
                'contact_email': 'ferrocarril@alausi.com',
                'facebook_url': 'https://facebook.com/elferrocarril',
                'instagram_url': 'https://instagram.com/elferrocarril',
                'latitude': Decimal('-2.200833'),
                'longitude': Decimal('-78.846944'),
                'num_employees': 5,
                'is_verified': True,
                'is_active': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Perfil creado: {provider1.business_name}'))
        else:
            self.stdout.write(self.style.WARNING(f'○ Perfil ya existe: {provider1.business_name}'))

        # Perfil prestador 2
        provider2, created = TourismProvider.objects.get_or_create(
            user=prestador2,
            defaults={
                'business_name': 'Hotel Panorama Andino',
                'ruc': '9876543210001',
                'description': 'Hotel boutique con vista panorámica a los Andes y servicios de primera. Habitaciones confortables y ambiente familiar.',
                'address': 'Calle Eloy Alfaro 234, Alausí',
                'star_rating': 5,
                'is_categorized': True,
                'contact_phone': '032930456',
                'contact_email': 'info@panoramaandino.com',
                'website': 'https://panoramaandino.com',
                'facebook_url': 'https://facebook.com/panoramaandino',
                'instagram_url': 'https://instagram.com/panoramaandino',
                'latitude': Decimal('-2.198333'),
                'longitude': Decimal('-78.848056'),
                'num_employees': 12,
                'is_verified': True,
                'is_active': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Perfil creado: {provider2.business_name}'))
        else:
            self.stdout.write(self.style.WARNING(f'○ Perfil ya existe: {provider2.business_name}'))

        # ============================================
        # CREAR SERVICIOS TURÍSTICOS
        # ============================================

        self.stdout.write(self.style.WARNING('\nCreando servicios turísticos...'))

        # Obtener categorías
        try:
            cat_alimentos = Category.objects.get(name='Alimentos y Bebidas')
            cat_hospedaje = Category.objects.get(name='Hospedaje')
            cat_guianza = Category.objects.get(name='Guianza Turística')
        except Category.DoesNotExist:
            self.stdout.write(self.style.ERROR('ERROR: Primero debes ejecutar: python manage.py load_initial_data'))
            return

        # Servicios del Restaurante
        service1, created = TourismService.objects.get_or_create(
            provider=provider1,
            title='Menú Ejecutivo Ecuatoriano',
            defaults={
                'category': cat_alimentos,
                'description': 'Delicioso menú ejecutivo con platos típicos ecuatorianos. Incluye sopa, segundo y jugo natural. Ingredientes frescos y locales.',
                'price': Decimal('8.50'),
                'is_available': True,
                'capacity': 50,
                'duration_hours': Decimal('1.0'),
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service1.title}'))

        service2, created = TourismService.objects.get_or_create(
            provider=provider1,
            title='Cena Romántica',
            defaults={
                'category': cat_alimentos,
                'description': 'Cena especial para parejas con vista al atardecer y música en vivo los fines de semana.',
                'price': Decimal('35.00'),
                'is_available': True,
                'capacity': 20,
                'duration_hours': Decimal('2.5'),
                'is_featured': False
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service2.title}'))

        service3, created = TourismService.objects.get_or_create(
            provider=provider1,
            title='Desayuno Continental',
            defaults={
                'category': cat_alimentos,
                'description': 'Desayuno buffet con variedad de panes, frutas, jugos y café ecuatoriano.',
                'price': Decimal('5.50'),
                'is_available': True,
                'capacity': 60,
                'duration_hours': Decimal('0.5'),
                'is_featured': False
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service3.title}'))

        # Servicios del Hotel
        service4, created = TourismService.objects.get_or_create(
            provider=provider2,
            title='Habitación Doble Premium',
            defaults={
                'category': cat_hospedaje,
                'description': 'Habitación amplia con vista panorámica a las montañas, baño privado, TV cable, WiFi gratuito y desayuno incluido.',
                'price': Decimal('65.00'),
                'is_available': True,
                'capacity': 2,
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service4.title}'))

        service5, created = TourismService.objects.get_or_create(
            provider=provider2,
            title='Suite Familiar',
            defaults={
                'category': cat_hospedaje,
                'description': 'Suite espaciosa para familias, 2 habitaciones, sala de estar y cocina pequeña. Perfecto para estancias largas.',
                'price': Decimal('95.00'),
                'is_available': True,
                'capacity': 5,
                'is_featured': False
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service5.title}'))

        service6, created = TourismService.objects.get_or_create(
            provider=provider2,
            title='Habitación Individual',
            defaults={
                'category': cat_hospedaje,
                'description': 'Habitación individual cómoda, ideal para viajeros solos. Incluye desayuno y WiFi.',
                'price': Decimal('45.00'),
                'is_available': True,
                'capacity': 1,
                'is_featured': False
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service6.title}'))

        service7, created = TourismService.objects.get_or_create(
            provider=provider2,
            title='Tour Nariz del Diablo',
            defaults={
                'category': cat_guianza,
                'description': 'Tour guiado al famoso trayecto del ferrocarril La Nariz del Diablo. Incluye transporte, guía bilingüe y refrigerio.',
                'price': Decimal('45.00'),
                'is_available': True,
                'capacity': 15,
                'duration_hours': Decimal('4.0'),
                'is_featured': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service7.title}'))

        service8, created = TourismService.objects.get_or_create(
            provider=provider2,
            title='Trekking Montañas Andinas',
            defaults={
                'category': cat_guianza,
                'description': 'Caminata por las montañas andinas con guía experto. Incluye equipo de seguridad y snack energético.',
                'price': Decimal('38.00'),
                'is_available': True,
                'capacity': 10,
                'duration_hours': Decimal('5.0'),
                'is_featured': False
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'✓ Servicio: {service8.title}'))

        # ============================================
        # RESUMEN FINAL
        # ============================================

        self.stdout.write(self.style.SUCCESS('\n' + '=' * 60))
        self.stdout.write(self.style.SUCCESS('✅ ¡DATOS DE PRUEBA CREADOS EXITOSAMENTE!'))
        self.stdout.write(self.style.SUCCESS('=' * 60))

        self.stdout.write(self.style.SUCCESS('\n📝 CREDENCIALES DE ACCESO:'))
        self.stdout.write(self.style.SUCCESS('-' * 60))
        self.stdout.write('   👤 Admin:       admin / (tu contraseña de superusuario)')
        self.stdout.write('   👥 Visitante:   visitante / visitante123')
        self.stdout.write('   🏢 Prestador 1: prestador1 / prestador123')
        self.stdout.write('   🏢 Prestador 2: prestador2 / prestador123')

        self.stdout.write(self.style.SUCCESS('\n📊 RESUMEN:'))
        self.stdout.write(self.style.SUCCESS('-' * 60))
        self.stdout.write(f'   Usuarios:     {User.objects.count()}')
        self.stdout.write(f'   Prestadores:  {TourismProvider.objects.count()}')
        self.stdout.write(f'   Categorías:   {Category.objects.count()}')
        self.stdout.write(f'   Servicios:    {TourismService.objects.count()}')

        self.stdout.write(self.style.SUCCESS('\n🚀 SIGUIENTE PASO:'))
        self.stdout.write(self.style.SUCCESS('-' * 60))
        self.stdout.write('   python manage.py runserver')
        self.stdout.write('   Luego abre: http://127.0.0.1:8000/admin/')
        self.stdout.write(self.style.SUCCESS('=' * 60 + '\n'))