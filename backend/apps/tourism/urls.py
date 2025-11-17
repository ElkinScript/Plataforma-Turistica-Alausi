from django.urls import path, include

app_name = 'tourism'

urlpatterns = [
    path('api/', include('apps.tourism.api.urls')),
]