import React, {useState} from 'react';
import {useAuth} from '../../context/AuthContext';
import {User, Mail, Phone, Save, Lock} from 'lucide-react';
import {toast} from 'react-toastify';

const Profile = () => {
    const {user, updateProfile} = useAuth();
    const [formData, setFormData] = useState({
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        email: user?.email || '',
        phone: user?.phone || '',
    });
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

        const result = await updateProfile(formData);
        setLoading(false);

        if (result.success) {
            toast.success('Perfil actualizado exitosamente');
        }
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Mi Perfil</h1>
                    <p className="text-gray-600">Administra tu información personal</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Sidebar - User Info */}
                    <div className="lg:col-span-1">
                        <div className="card text-center">
                            <div
                                className="w-24 h-24 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                                {user.avatar ? (
                                    <img
                                        src={`http://127.0.0.1:8000${user.avatar}`}
                                        alt={user.username}
                                        className="w-24 h-24 rounded-full object-cover"
                                    />
                                ) : (
                                    <User className="w-12 h-12 text-primary-600"/>
                                )}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 mb-1">
                                {user.full_name || user.username}
                            </h2>
                            <p className="text-gray-600 text-sm mb-4">@{user.username}</p>

                            <div
                                className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                                {user.user_type === 'prestador' ? 'Prestador Turístico' :
                                    user.user_type === 'visitante' ? 'Visitante' :
                                        'Administrador'}
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200 text-left space-y-3">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Miembro desde</p>
                                    <p className="text-sm font-semibold text-gray-800">
                                        {new Date(user.created_at).toLocaleDateString('es-EC', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                </div>

                                {user.is_provider && user.provider_info && (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Negocio</p>
                                        <p className="text-sm font-semibold text-gray-800">
                                            {user.provider_info.business_name}
                                        </p>
                                        {user.provider_info.is_verified && (
                                            <span className="text-xs text-green-600 font-semibold">
                        ✓ Verificado
                      </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Edit Form */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-800 mb-6">
                                Información Personal
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="label-field">Nombre</label>
                                        <input
                                            type="text"
                                            name="first_name"
                                            value={formData.first_name}
                                            onChange={handleChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="label-field">Apellido</label>
                                        <input
                                            type="text"
                                            name="last_name"
                                            value={formData.last_name}
                                            onChange={handleChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="label-field">Email</label>
                                    <div className="relative">
                                        <Mail
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="input-field pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="label-field">Teléfono</label>
                                    <div className="relative">
                                        <Phone
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="input-field pl-10"
                                            placeholder="0987654321"
                                        />
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600">
                                        <strong>Usuario:</strong> {user.username}
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">
                                        <strong>Tipo de cuenta:</strong> {
                                        user.user_type === 'prestador' ? 'Prestador Turístico' :
                                            user.user_type === 'visitante' ? 'Visitante' :
                                                'Administrador'
                                    }
                                    </p>
                                    <p className="text-xs text-gray-500 mt-2">
                                        * El nombre de usuario y tipo de cuenta no pueden ser modificados
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full btn-primary flex items-center justify-center space-x-2"
                                >
                                    {loading ? (
                                        <>
                                            <div
                                                className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Guardando...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5"/>
                                            <span>Guardar Cambios</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Change Password Section */}
                        <div className="card mt-6">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Seguridad
                            </h2>
                            <p className="text-gray-600 mb-4">
                                Para cambiar tu contraseña, contacta con el administrador o usa la opción de
                                recuperación de contraseña.
                            </p>
                            <button className="btn-secondary flex items-center space-x-2">
                                <Lock className="w-4 h-4"/>
                                <span>Cambiar Contraseña</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;