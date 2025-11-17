import React, {useState, useEffect} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {serviceService} from '../../api/serviceService';
import {categoryService} from '../../api/categoryService';
import {Search, Filter, DollarSign, MapPin, Star} from 'lucide-react';
import {toast} from 'react-toastify';

const Services = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');

    useEffect(() => {
        loadData();
    }, [selectedCategory]);

    const loadData = async () => {
        setLoading(true);
        try {
            const params = {};
            if (selectedCategory) {
                params.category = selectedCategory;
            }

            const [servicesData, categoriesData] = await Promise.all([
                serviceService.getAll(params),
                categoryService.getAll()
            ]);

            setServices(servicesData.results || servicesData);
            setCategories(categoriesData.results || categoriesData);
        } catch (error) {
            toast.error('Error al cargar servicios');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        if (categoryId) {
            setSearchParams({category: categoryId});
        } else {
            setSearchParams({});
        }
    };

    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        Servicios Turísticos
                    </h1>
                    <p className="text-gray-600">
                        Explora los mejores servicios turísticos de Alausí
                    </p>
                </div>

                {/* Filters */}
                <div className="card mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                            <input
                                type="text"
                                placeholder="Buscar servicios..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-10"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                            <select
                                value={selectedCategory}
                                onChange={(e) => handleCategoryChange(e.target.value)}
                                className="input-field pl-10"
                            >
                                <option value="">Todas las categorías</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Services Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="card animate-pulse">
                                <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                                <div className="bg-gray-300 h-6 rounded mb-2"></div>
                                <div className="bg-gray-300 h-4 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : filteredServices.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No se encontraron servicios</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredServices.map((service) => (
                            <Link
                                key={service.id}
                                to={`/servicios/${service.slug}`}
                                className="card hover:shadow-xl transition-all transform hover:-translate-y-1 p-0 overflow-hidden"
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
                      <i className="fas fa-image"></i>
                    </span>
                                    </div>
                                )}

                                <div className="p-4">
                  <span
                      className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold mb-2">
                    {service.category_name}
                  </span>

                                    {service.is_featured && (
                                        <span
                                            className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold mb-2 ml-2">
                      ⭐ Destacado
                    </span>
                                    )}

                                    <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                        {service.description}
                                    </p>

                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-1 text-primary-600 font-bold text-lg">
                                            <DollarSign className="w-5 h-5"/>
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

                                    <div className="flex items-center text-gray-500 text-xs">
                                        <MapPin className="w-3 h-3 mr-1"/>
                                        <span className="line-clamp-1">{service.provider_name}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Services;