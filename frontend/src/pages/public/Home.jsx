import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {serviceService} from '../../api/serviceService';
import {categoryService} from '../../api/categoryService';
import {MapPin, DollarSign, Clock, TrendingUp, Star} from 'lucide-react';
import {toast} from 'react-toastify';

const Home = () => {
    const [featuredServices, setFeaturedServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats] = useState({
        providers: 50,
        services: 120,
        categories: 7
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [servicesData, categoriesData] = await Promise.all([
                serviceService.getFeatured(),
                categoryService.getAll()
            ]);
            setFeaturedServices(servicesData);
            setCategories(categoriesData.results || categoriesData);
        } catch (error) {
            toast.error('Error al cargar datos');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in">
                        Descubre Alausí
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-primary-100">
                        Tu guía digital para explorar los mejores servicios turísticos del cantón
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/servicios"
                            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition"
                        >
                            Ver Servicios
                        </Link>
                        <Link
                            to="/register"
                            className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 transition border-2 border-white"
                        >
                            Registrar mi Negocio
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary-600 mb-2">
                                {stats.providers}+
                            </div>
                            <p className="text-gray-600">Prestadores Registrados</p>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary-600 mb-2">
                                {stats.services}+
                            </div>
                            <p className="text-gray-600">Servicios Disponibles</p>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary-600 mb-2">
                                {stats.categories}
                            </div>
                            <p className="text-gray-600">Categorías</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
                        Explora por Categoría
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                to={`/servicios?category=${category.id}`}
                                className="card text-center hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                <div className="text-4xl mb-3">
                                    <i className={`fas ${category.icon} text-primary-600`}></i>
                                </div>
                                <h3 className="font-semibold text-sm">{category.name}</h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    {category.service_count} servicios
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Services */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Servicios Destacados
                        </h2>
                        <Link
                            to="/servicios"
                            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center space-x-2"
                        >
                            <span>Ver todos</span>
                            <TrendingUp className="w-4 h-4"/>
                        </Link>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="card animate-pulse">
                                    <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                                    <div className="bg-gray-300 h-6 rounded mb-2"></div>
                                    <div className="bg-gray-300 h-4 rounded"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {featuredServices.map((service) => (
                                <Link
                                    key={service.id}
                                    to={`/servicios/${service.slug}`}
                                    className="card hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden p-0"
                                >
                                    {service.main_image ? (
                                        <img
                                            src={`http://127.0.0.1:8000${service.main_image}`}
                                            alt={service.title}
                                            className="w-full h-48 object-cover"
                                        />
                                    ) : (
                                        <div
                                            className="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                      <span className="text-white text-4xl">
                        <i className={`fas ${service.category_name === 'Alimentos y Bebidas' ? 'fa-utensils' : 'fa-bed'}`}></i>
                      </span>
                                        </div>
                                    )}
                                    <div className="p-4">
                    <span
                        className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold mb-2">
                      {service.category_name}
                    </span>
                                        <h3 className="font-bold text-lg mb-2 text-gray-800">
                                            {service.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                            {service.description}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center space-x-1 text-primary-600 font-bold">
                                                <DollarSign className="w-4 h-4"/>
                                                <span>{service.price}</span>
                                            </div>
                                            {service.average_rating > 0 && (
                                                <div className="flex items-center space-x-1 text-yellow-500">
                                                    <Star className="w-4 h-4 fill-current"/>
                                                    <span className="text-sm font-semibold">
                            {service.average_rating}
                          </span>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">
                                            {service.provider_name}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        ¿Tienes un negocio turístico en Alausí?
                    </h2>
                    <p className="text-xl mb-8 text-primary-100">
                        Regístrate gratis y aumenta la visibilidad de tus servicios
                    </p>
                    <Link
                        to="/register"
                        className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition"
                    >
                        Crear Cuenta Gratis
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;