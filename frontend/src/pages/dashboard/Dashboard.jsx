import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import {providerService} from '../../api/providerService';
import {serviceService} from '../../api/serviceService';
import {messageService} from '../../api/messageService';
import {
    LayoutDashboard,
    Package,
    Mail,
    Eye,
    Plus,
    TrendingUp,
    Users,
    DollarSign
} from 'lucide-react';
import {toast} from 'react-toastify';

const Dashboard = () => {
    const {user} = useAuth();
    const [provider, setProvider] = useState(null);
    const [services, setServices] = useState([]);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalServices: 0,
        activeServices: 0,
        totalViews: 0,
        unreadMessages: 0,
    });

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const [providerData, messagesData] = await Promise.all([
                providerService.getMyProfile(),
                messageService.getAll()
            ]);

            setProvider(providerData);

            const servicesData = await serviceService.getAll({provider: providerData.id});
            const servicesList = servicesData.results || servicesData;
            setServices(servicesList);

            const messagesList = messagesData.results || messagesData;
            setMessages(messagesList);

            // Calculate stats
            setStats({
                totalServices: servicesList.length,
                activeServices: servicesList.filter(s => s.is_available).length,
                totalViews: servicesList.reduce((sum, s) => sum + s.views_count, 0),
                unreadMessages: messagesList.filter(m => !m.is_read).length,
            });

        } catch (error) {
            if (error.response?.status === 404) {
                toast.info('Debes crear tu perfil de prestador primero');
            } else {
                toast.error('Error al cargar datos');
            }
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
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="card text-center max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Crea tu Perfil de Prestador
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Para acceder al dashboard, primero debes crear tu perfil de prestador turístico
                        </p>
                        <Link to="/crear-prestador" className="btn-primary inline-flex items-center space-x-2">
                            <Plus className="w-5 h-5"/>
                            <span>Crear Perfil de Prestador</span>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Dashboard
                    </h1>
                    <p className="text-gray-600">
                        Bienvenido, {provider.business_name}
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-sm">Total Servicios</p>
                                <p className="text-3xl font-bold">{stats.totalServices}</p>
                            </div>
                            <Package className="w-12 h-12 text-blue-200"/>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 text-sm">Servicios Activos</p>
                                <p className="text-3xl font-bold">{stats.activeServices}</p>
                            </div>
                            <TrendingUp className="w-12 h-12 text-green-200"/>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-purple-100 text-sm">Total Visitas</p>
                                <p className="text-3xl font-bold">{stats.totalViews}</p>
                            </div>
                            <Eye className="w-12 h-12 text-purple-200"/>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-orange-100 text-sm">Mensajes Nuevos</p>
                                <p className="text-3xl font-bold">{stats.unreadMessages}</p>
                            </div>
                            <Mail className="w-12 h-12 text-orange-200"/>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Services List */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">
                                    Mis Servicios
                                </h2>
                                <Link
                                    to="/dashboard/servicios/nuevo"
                                    className="btn-primary flex items-center space-x-2"
                                >
                                    <Plus className="w-4 h-4"/>
                                    <span>Nuevo Servicio</span>
                                </Link>
                            </div>

                            {services.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    <Package className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
                                    <p>No tienes servicios registrados</p>
                                    <Link
                                        to="/dashboard/servicios/nuevo"
                                        className="text-primary-600 hover:underline mt-2 inline-block"
                                    >
                                        Crear tu primer servicio
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {services.slice(0, 5).map((service) => (
                                        <Link
                                            key={service.id}
                                            to={`/servicios/${service.slug}`}
                                            className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition"
                                        >
                                            {service.main_image ? (
                                                <img
                                                    src={`http://127.0.0.1:8000${service.main_image}`}
                                                    alt={service.title}
                                                    className="w-20 h-20 object-cover rounded-lg"
                                                />
                                            ) : (
                                                <div
                                                    className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center"
                                                >
                                                    <Package className="w-8 h-8 text-gray-400"/>
                                                </div>
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-800">
                                                    {service.title}
                                                </h3>
                                                <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1"/>
                              {service.price}
                          </span>
                                                    <span className="flex items-center">
                            <Eye className="w-4 h-4 mr-1"/>
                                                        {service.views_count}
                          </span>
                                                    <span className={`px-2 py-1 rounded-full text-xs ${
                                                        service.is_available
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-red-100 text-red-700'
                                                    }`}>
                            {service.is_available ? 'Activo' : 'Inactivo'}
                          </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {services.length > 5 && (
                                <div className="mt-6 text-center">
                                    <Link
                                        to="/dashboard/servicios"
                                        className="text-primary-600 hover:text-primary-700 font-semibold"
                                    >
                                        Ver todos los servicios →
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="lg:col-span-1">
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-800 mb-6">
                                Mensajes Recientes
                            </h2>

                            {messages.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    <Mail className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
                                    <p>No tienes mensajes</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {messages.slice(0, 5).map((message) => (
                                        <div
                                            key={message.id}
                                            className={`p-4 rounded-lg border ${
                                                message.is_read
                                                    ? 'bg-white border-gray-200'
                                                    : 'bg-blue-50 border-blue-200'
                                            }`}
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="font-semibold text-gray-800">
                                                    {message.name}
                                                </h3>
                                                {!message.is_read && (
                                                    <span className="bg-blue-500 w-2 h-2 rounded-full"></span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600 mb-2">
                                                {message.service_title}
                                            </p>
                                            <p className="text-sm text-gray-700 line-clamp-2">
                                                {message.message}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-2">
                                                {new Date(message.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {messages.length > 5 && (
                                <div className="mt-6 text-center">
                                    <Link
                                        to="/dashboard/mensajes"
                                        className="text-primary-600 hover:text-primary-700 font-semibold"
                                    >
                                        Ver todos los mensajes →
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Provider Info */}
                        <div className="card mt-6">
                            <h3 className="font-bold text-gray-800 mb-4">
                                Mi Perfil
                            </h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Estado:</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                        provider.is_verified
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                    {provider.is_verified ? '✓ Verificado' : 'Pendiente'}
                  </span>
                                </div>
                                {provider.star_rating && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Calificación:</span>
                                        <span>{'⭐'.repeat(provider.star_rating)}</span>
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Empleados:</span>
                                    <span className="font-semibold">{provider.num_employees}</span>
                                </div>
                            </div>
                            <Link
                                to="/dashboard/perfil"
                                className="btn-secondary w-full mt-4"
                            >
                                Editar Perfil
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;