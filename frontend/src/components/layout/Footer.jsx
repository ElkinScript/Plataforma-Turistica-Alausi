import React from 'react';
import {Link} from 'react-router-dom';
import {Mountain, Facebook, Instagram, Mail, Phone, MapPin} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo y descripción */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <Mountain className="w-8 h-8"/>
                            <span className="text-xl font-bold">Turismo Alausí</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Plataforma digital para prestadores de servicios turísticos del cantón Alausí, Ecuador.
                        </p>
                    </div>

                    {/* Enlaces */}
                    <div>
                        <h3 className="font-semibold mb-4">Enlaces</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-white transition">
                                    Inicio
                                </Link>
                            </li>
                            <li>
                                <Link to="/servicios" className="text-gray-400 hover:text-white transition">
                                    Servicios
                                </Link>
                            </li>
                            <li>
                                <Link to="/prestadores" className="text-gray-400 hover:text-white transition">
                                    Prestadores
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h3 className="font-semibold mb-4">Contacto</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4"/>
                                <span>Alausí, Chimborazo, Ecuador</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Phone className="w-4 h-4"/>
                                <span>+593 99 999 9999</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Mail className="w-4 h-4"/>
                                <span>info@turismoalausi.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Redes sociales */}
                    <div>
                        <h3 className="font-semibold mb-4">Síguenos</h3>
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white transition"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-6 h-6"/>
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white transition"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6"/>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
                    <p>© 2024 Turismo Alausí - Proyecto Académico basado en estudio científico</p>
                    <p className="mt-1">Desarrollo Web - Ingeniería de Software</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
