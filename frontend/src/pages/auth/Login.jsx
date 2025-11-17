import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import {LogIn, Eye, EyeOff} from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const {login} = useAuth();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const result = await login(formData.username, formData.password);

        setLoading(false);

        if (result.success) {
            navigate('/');
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4">
            <div className="max-w-md w-full">
                <div className="card">
                    <div className="text-center mb-8">
                        <div
                            className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                            <LogIn className="w-8 h-8 text-primary-600"/>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800">Iniciar Sesión</h2>
                        <p className="text-gray-600 mt-2">
                            Accede a tu cuenta de Turismo Alausí
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="label-field">Usuario</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="tu_usuario"
                                required
                            />
                        </div>

                        <div>
                            <label className="label-field">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="input-field pr-10"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5"/>
                                    ) : (
                                        <Eye className="w-5 h-5"/>
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    <span>Iniciando sesión...</span>
                                </>
                            ) : (
                                <>
                                    <LogIn className="w-5 h-5"/>
                                    <span>Iniciar Sesión</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-600">
                            ¿No tienes una cuenta?{' '}
                            <Link
                                to="/register"
                                className="text-primary-600 hover:text-primary-700 font-semibold"
                            >
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>

                    {/* Credenciales de prueba */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
                        <p className="font-semibold text-gray-700 mb-2">Cuentas de prueba:</p>
                        <ul className="text-gray-600 space-y-1">
                            <li>• Visitante: <code className="bg-white px-2 py-1 rounded">visitante /
                                visitante123</code></li>
                            <li>• Prestador: <code className="bg-white px-2 py-1 rounded">prestador1 /
                                prestador123</code></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;