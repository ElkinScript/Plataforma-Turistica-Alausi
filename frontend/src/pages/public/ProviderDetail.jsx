import React, {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import {providerService} from '../../api/providerService';
import {
    MapPin,
    Phone,
    Mail,
    Globe,
    Users,
    Star,
    Facebook,
    Instagram,
    ExternalLink
} from 'lucide-react';
import {toast} from 'react-toastify';

const ProviderDetail = () => {
    const {slug} = useParams();
    const [provider, setProvider] = useState(null);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProvider();
    }, [slug]);

    const loadProvider = async () => {
        try {
            const [providerData, servicesData] = await Promise.all([
                providerService.getBySlug(slug),
                providerService.getServices(slug)
            ]);
            setProvider(providerData);
            setServices(servicesData);
        } catch (error) {
            toast.error('Error al cargar prestador');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!provider) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Prestador no encontrado</h2>
                <Link to="/prestadores" className="text-primary-600 hover:underline mt-4 inline-block">
                    Volver a prestadores
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Breadcrumb */}
                <div className="mb-6 text-sm text-gray-600">
                    <Link to="/" className="hover:text-primary-600">Inicio</Link>
                    <span className="mx-2">/</span>
                    <Link to="/prestadores" className="hover:text-primary-600">Prestadores</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-800">{provider.business_name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header */}
                        <div className="card">
                            <div className="flex items-start space-x-4 mb-6">
                                {provider.logo && (
                                    <img
                                        src={`http://127.0.0.1:8000${provider.logo}`}
                                        alt={provider.business_name}
                                        className="w-24 h-24 rounded-lg object-cover"
                                    />
                                )}
                                <div className="flex-1">
                                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                        {provider.business_name}
                                    </h1>
                                    <div className="flex items-center space-x-3">
                                        {provider.is_verified && (
                                            <span
                                                className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        ✓ Verificado
                      </span>
                                        )}
                                        {provider.star_rating && (
                                            <div className="flex items-center">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-5 h-5 ${
                                                            i < provider.star_rating
                                                                ? 'text-yellow-400 fill-current'
                                                                : 'text-gray-300'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                {provider.description}
                            </p>
                        </div>

                        {/* Services */}
                        <div className="card">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                Servicios Ofrecidos ({services.length})
                            </h2>

                            {services.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">
                                    Este prestador aún no tiene servicios publicados
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {services.map((service) => (
                                        <Link
                                            key={service.id}
                                            to={`/servicios/${service.slug}`}
                                            className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all"
                                        >
                                            {service.main_image && (
                                                <img
                                                    src={`http://127.0.0.1:8000${service.main_image}`}
                                                    alt={service.title}
                                                    className="w-full h-32 object-cover rounded-lg mb-3"
                                                />
                                            )}
                                            <h3 className="font-bold text-gray-800 mb-2">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                                {service.description}
                                            </p>
                                            <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-bold">
                          ${service.price}
                        </span>
                                                <span className="text-xs text-gray-500">
                          {service.views_count} vistas
                        </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="card sticky top-4 space-y-6">
                            <h2 className="text-xl font-bold text-gray-800">
                                Información de Contacto
                            </h2>

                            <div className="space-y-4">
                                {provider.address && (
                                    <div className="flex items-start space-x-3">
                                        <MapPin className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0"/>
                                        <span className="text-gray-700">{provider.address}</span>
                                    </div>
                                )}

                                {provider.contact_phone && (
                                    <div className="flex items-center space-x-3">
                                        <Phone className="w-5 h-5 text-primary-600"/>
                                        <a
                                            href={`tel:${provider.contact_phone}`}
                                            className="text-gray-700 hover:text-primary-600"
                                        >
                                            {provider.contact_phone}
                                        </a>
                                    </div>
                                )}

                                {provider.contact_email && (
                                    <div className="flex items-center space-x-3">
                                        <Mail className="w-5 h-5 text-primary-600"/>
                                        <a
                                            href={`mailto:${provider.contact_email}`}
                                            className="text-gray-700 hover:text-primary-600 break-all"
                                        >
                                            {provider.contact_email}
                                        </a>
                                    </div>
                                )}

                                {provider.website && (
                                    <div className="flex items-center space-x-3">
                                        <Globe className="w-5 h-5 text-primary-600"/>
                                        <a
                                            href={provider.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                                        >
                                            <span>Visitar sitio web</span>
                                            <ExternalLink className="w-4 h-4"/>
                                        </a>
                                    </div>
                                )}

                                {provider.num_employees && (
                                    <div className="flex items-center space-x-3">
                                        <Users className="w-5 h-5 text-primary-600"/>
                                        <span className="text-gray-700">
                      {provider.num_employees} empleado{provider.num_employees !== 1 ? 's' : ''}
                    </span>
                                    </div>
                                )}
                            </div>

                            {/* Social Media */}
                            {(provider.facebook_url || provider.instagram_url) && (
                                <>
                                    <hr/>
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-4">Redes Sociales</h3>
                                        <div className="flex space-x-4">
                                            {provider.facebook_url && (
                                                <a
                                                    href={provider.facebook_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:text-blue-700"
                                                    aria-label="Facebook"
                                                >
                                                    <Facebook className="w-8 h-8"/>
                                                </a>
                                            )}
                                            {provider.instagram_url && (
                                                <a
                                                    href={provider.instagram_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-pink-600 hover:text-pink-700"
                                                    aria-label="Instagram"
                                                >
                                                    <Instagram className="w-8 h-8"/>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Location Map */}
                            {provider.has_location && (
                                <>
                                    <hr/>
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-4">Ubicación</h3>
                                        <a
                                            href={`https://www.google.com/maps?q=${provider.latitude},${provider.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary w-full flex items-center justify-center space-x-2"
                                        >
                                            <MapPin className="w-4 h-4"/>
                                            <span>Ver en Google Maps</span>
                                        </a>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProviderDetail;
