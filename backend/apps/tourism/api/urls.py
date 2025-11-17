from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .viewsets import (
    CategoryViewSet,
    TourismProviderViewSet,
    TourismServiceViewSet,
    ContactMessageViewSet
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'providers', TourismProviderViewSet, basename='provider')
router.register(r'services', TourismServiceViewSet, basename='service')
router.register(r'messages', ContactMessageViewSet, basename='message')

urlpatterns = [
    path('', include(router.urls)),
]