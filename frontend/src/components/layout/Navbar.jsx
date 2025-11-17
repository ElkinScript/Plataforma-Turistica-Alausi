import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import {Menu, X, User, LogOut, LayoutDashboard, Mountain} from 'lucide-react';

const Navbar = () => {
    const {isAuthenticated, user, logout} = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-primary-600 text-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/"
                          className="flex items-center space-x-2 text-xl font-bold hover:text-primary-100 transition">
                        <Mountain className="w-8 h-8"/>
                        <span>Turismo Alausí</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="hover:text-primary-100 transition">
                            Inicio
                        </Link>
                        <Link to="/servicios" className="hover:text-primary-100 transition">
                            Servicios
                        </Link>
                        <Link to="/prestadores" className="hover:text-primary-100 transition">
                            Prestadores
                        </Link>

                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                {user?.user_type === 'prestador' && (
                                    <Link
                                        to="/dashboard"
                                        className="flex items-center space-x-1 hover:text-primary-100 transition"
                                    >
                                        <LayoutDashboard className="w-4 h-4"/>
                                        <span>Dashboard</span>
                                    </Link>
                                )}
                                <div className="relative group">
                                    <button className="flex items-center space-x-2 hover:text-primary-100 transition">
                                        <User className="w-5 h-5"/>
                                        <span>{user?.username}</span>
                                    </button>
                                    <div
                                        className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                        <Link
                                            to="/perfil"
                                            className="block px-4 py-2 hover:bg-gray-100 transition"
                                        >
                                            Mi Perfil
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 hover:bg-gray-100 transition flex items-center space-x-2"
                                        >
                                            <LogOut className="w-4 h-4"/>
                                            <span>Cerrar Sesión</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link
                                    to="/login"
                                    className="hover:text-primary-100 transition"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-white text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition"
                                >
                                    Registrarse
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden"
                    >
                        {isMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 space-y-3">
                        <Link
                            to="/"
                            className="block hover:text-primary-100 transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Inicio
                        </Link>
                        <Link
                            to="/servicios"
                            className="block hover:text-primary-100 transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Servicios
                        </Link>
                        <Link
                            to="/prestadores"
                            className="block hover:text-primary-100 transition"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Prestadores
                        </Link>
                        {isAuthenticated ? (
                            <>
                                {user?.user_type === 'prestador' && (
                                    <Link
                                        to="/dashboard"
                                        className="block hover:text-primary-100 transition"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                )}
                                <Link
                                    to="/perfil"
                                    className="block hover:text-primary-100 transition"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Mi Perfil
                                </Link>
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsMenuOpen(false);
                                    }}
                                    className="block text-left hover:text-primary-100 transition"
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="block hover:text-primary-100 transition"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link
                                    to="/register"
                                    className="block bg-white text-primary-600 px-4 py-2 rounded-lg text-center font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;