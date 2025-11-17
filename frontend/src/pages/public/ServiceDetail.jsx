import React, {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import {serviceService} from '../../api/serviceService';
import {messageService} from '../../api/messageService';
import {DollarSign, MapPin, Users, Clock, Star, Mail, Phone, Send} from 'lucide-react';
import {toast} from 'react-toastify';

const ServiceDetail = () => {
    const {slug} = useParams();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [sendingMessage, setSendingMessage] = useState(false);

    useEffect(() => {
        loadService();
    }, [slug]);

    const loadService = async () => {
        try {
            const data = await serviceService.getBySlug(slug);
            setService(data);
        } catch (error) {
            toast.error('Error al cargar el servicio');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleContactChange = (e) => {
        setContactForm({
            ...contactForm,
            [e.target.name]: e.target.value,
        });
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        setSendingMessage(true);

        try {
            await messageService.send({
                service: service.id,
                ...contactForm,
            });
            toast.success('Mensaje enviado correctamente');
            setContactForm({
                name: '',
                email: '',
                phone: '',
                message: '',
            });
        } catch (error) {
            toast.error('Error al enviar mensaje');
            console.error(error);
        } finally {
            setSendingMessage(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!service) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Servicio no encontrado</h2>
                <Link to="/servicios" className="text-primary-600 hover:underline mt-4 inline-block">
                    Volver a servicios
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
                    <Link to="/servicios" className="hover:text-primary-600">Servicios</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-800">{service.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Images */}
                        <div className="card p-0 overflow-hidden">
                            <img
                                src={service.main_image ? `http://127.0.0.1:8000${service.main_image}` : '/placeholder.jpg'}
                                alt={service.title}
                                className="w-full h-96 object-cover"
                            />
                            {(service.image_2 || service.image_3) && (
                                <div className="grid grid-cols-2 gap-2 p-4">
                                    {service.image_2 && (
                                        <img
                                            src={`http://127.0.0.1:8000${service.image_2}`}
                                            alt={`${service.title} - 2`}
                                            className="w-full h-48 object-cover rounded-lg"
                                        />
                                    )}
                                    {service.image_3 && (
                                        <img
                                            src={`http://127.0.0.1:8000${service.image_3}`}
                                            alt={`${service.title} - 3`}
                                            className="w-full h-48 object-cover rounded-lg"
                                        />
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="card">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                        {service.title}
                                    </h1>
                                    <div className="flex items-center space-x-4 text-gray-600">
                    <span
                        className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {service.category.name}
                    </span>
                                        {service.is_featured && (
                                            <span
                                                className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                        ⭐ Destacado
                      </span>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-primary-600 flex items-center">
                                        <DollarSign className="w-8 h-8"/>
                                        {service.price}
                                    </div>
                                    <p className="text-sm text-gray-500">Por persona</p>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                                {service.capacity && (
                                    <div className="flex items-center space-x-2">
                                        <Users className="w-5 h-5 text-primary-600"/>
                                        <div>
                                            <p className="text-xs text-gray-500">Capacidad</p>
                                            <p className="font-semibold">{service.capacity} personas</p>
                                        </div>
                                    </div>
                                )}
                                {service.duration_hours && (
                                    <div className="flex items-center space-x-2">
                                        <Clock className="w-5 h-5 text-primary-600"/>
                                        <div>
                                            <p className="text-xs text-gray-500">Duración</p>
                                            <p className="font-semibold">{service.duration_hours} horas</p>
                                        </div>
                                    </div>
                                )}
                                {service.average_rating > 0 && (
                                    <div className="flex items-center space-x-2">
                                        <Star className="w-5 h-5 text-yellow-500 fill-current"/>
                                        <div>
                                            <p className="text-xs text-gray-500">Calificación</p>
                                            <p className="font-semibold">{service.average_rating} / 5</p>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center space-x-2">
                                    <MapPin className="w-5 h-5 text-primary-600"/>
                                    <div>
                                        <p className="text-xs text-gray-500">Vistas</p>
                                        <p className="font-semibold">{service.views_count}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 mb-3">Descripción</h2>
                                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                    {service.description}
                                </p>
                            </div>
                        </div>

                        {/* Provider Info */}
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Prestador de Servicios
                            </h2>
                            <Link
                                to={`/prestadores/${service.provider.slug}`}
                                className="flex items-start space-x-4 hover:bg-gray-50 p-4 rounded-lg transition"
                            >
                                {service.provider.logo && (
                                    <img
                                        src={`http://127.0.0.1:8000${service.provider.logo}`}
                                        alt={service.provider.business_name}
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                )}
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-gray-800">
                                        {service.provider.business_name}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-2">
                                        {service.provider.description?.substring(0, 150)}...
                                    </p>
                                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                                        {service.provider.is_verified && (
                                            <span className="flex items-center text-green-600">
                        ✓ Verificado
                      </span>
                                        )}
                                        {service.provider.star_rating && (
                                            <span className="flex items-center">
                        {'⭐'.repeat(service.provider.star_rating)}
                      </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="card sticky top-4">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Información de Contacto
                            </h2>

                            <div className="space-y-3 mb-6">
                                {service.provider.contact_phone && (
                                    <div className="flex items-center space-x-3 text-gray-700">
                                        <Phone className="w-5 h-5 text-primary-600"/>
                                        <span>{service.provider.contact_phone}</span>
                                    </div>
                                )}
                                {service.provider.contact_email && (
                                    <div className="flex items-center space-x-3 text-gray-700">
                                        <Mail className="w-5 h-5 text-primary-600"/>
                                        <span className="break-all">{service.provider.contact_email}</span>
                                    </div>
                                )}
                                {service.provider.address && (
                                    <div className="flex items-start space-x-3 text-gray-700">
                                        <MapPin className="w-5 h-5 text-primary-600 mt-1"/>
                                        <span>{service.provider.address}</span>
                                    </div>
                                )}
                            </div>

                            <hr className="my-6"/>

                            <h3 className="font-bold text-gray-800 mb-4">Enviar Mensaje</h3>
                            <form onSubmit={handleContactSubmit} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Tu nombre"
                                        value={contactForm.name}
                                        onChange={handleContactChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Tu email"
                                        value={contactForm.email}
                                        onChange={handleContactChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Tu teléfono"
                                        value={contactForm.phone}
                                        onChange={handleContactChange}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                  <textarea
                      name="message"
                      placeholder="Tu mensaje"
                      value={contactForm.message}
                      onChange={handleContactChange}
                      className="input-field"
                      rows="4"
                      required
                  ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={sendingMessage}
                                    className="w-full btn-primary flex items-center justify-center space-x-2"
                                >
                                    {sendingMessage ? (
                                        <>
                                            <div
                                                className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Enviando...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5"/>
                                            <span>Enviar Mensaje</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;