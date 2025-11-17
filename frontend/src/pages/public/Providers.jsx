import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {providerService} from '../../api/providerService';
import {Search, MapPin, Star, Phone, Mail, ExternalLink} from 'lucide-react';
import {toast} from 'react-toastify';

const Providers = () => {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadProviders();
    }, []);

    const loadProviders = async () => {
        try {
            const data = await providerService.getAll();
            setProviders(data.results || data);
        } catch (error) {
            toast.error('Error al cargar prestadores');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredProviders = providers.filter(provider =>
        provider.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.address?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        Prestadores Turísticos
                    </h1>
                    <p className="text-gray-600">
                        Conoce a los prestadores de servicios turísticos registrados en Alausí
                    </p>
                </div>

                {/* Search */}
                <div className="card mb-8">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                        <input
                            type="text"
                            placeholder="Buscar prestadores por nombre, descripción o ubicación..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field pl-10"
                        />
                    </div>
                </div>

                {/* Providers Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="card animate-pulse">
                                <div className="bg-gray-300 h-32 rounded-lg mb-4"></div>
                                <div className="bg-gray-300 h-6 rounded mb-2"></div>
                                <div className="bg-gray-300 h-4 rounded mb-2"></div>
                                <div className="bg-gray-300 h-4 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : filteredProviders.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No se encontraron prestadores</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProviders.map((provider) => (
                            <div key={provider.id} className="card hover:shadow-xl transition-all">
                                {/* Logo/Cover */}
                                {provider.logo ? (
                                    <img
                                        src={`http://127.0.0.1:8000${provider.logo}`}
                                        alt={provider.business_name}
                                        className="w-full h-32 object-cover rounded-lg mb-4"
                                    />
                                ) : (
                                    <div
                                        className="w-full h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">
                      {provider.business_name.charAt(0)}
                    </span>
                                    </div>
                                )}

                                {/* Info */}
                                <div className="mb-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="text-xl font-bold text-gray-800">
                                            {provider.business_name}
                                        </h3>
                                        {provider.is_verified && (
                                            <span className="text-green-500 text-sm font-semibold">
                        ✓ Verificado
                      </span>
                                        )}
                                    </div>

                                    {provider.star_rating && (
                                        <div className="flex items-center mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`w-4 h-4 ${
                                                        i < provider.star_rating
                                                            ? 'text-yellow-400 fill-current'
                                                            : 'text-gray-300'
                                                    }`}
                                                />
                                            ))}
                                            <span className="ml-2 text-sm text-gray-600">
                        ({provider.star_rating} estrellas)
                      </span>
                                        </div>
                                    )}

                                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                                        {provider.description}
                                    </p>

                                    <div className="space-y-2 text-sm">
                                        {provider.address && (
                                            <div className="flex items-start space-x-2 text-gray-700">
                                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-600"/>
                                                <span className="line-clamp-2">{provider.address}</span>
                                            </div>
                                        )}
                                        {provider.contact_phone && (
                                            <div className="flex items-center space-x-2 text-gray-700">
                                                <Phone className="w-4 h-4 text-primary-600"/>
                                                <span>{provider.contact_phone}</span>
                                            </div>
                                        )}
                                        {provider.contact_email && (
                                            <div className="flex items-center space-x-2 text-gray-700">
                                                <Mail className="w-4 h-4 text-primary-600"/>
                                                <span className="truncate">{provider.contact_email}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">
                    {provider.service_count} servicio{provider.service_count !== 1 ? 's' : ''}
                  </span>
                                    <Link
                                        to={`/prestadores/${provider.slug}`}
                                        className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center space-x-1"
                                    >
                                        <span>Ver más</span>
                                        <ExternalLink className="w-4 h-4"/>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Providers;