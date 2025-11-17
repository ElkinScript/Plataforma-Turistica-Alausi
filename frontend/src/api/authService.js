import axiosInstance from './axios';

const API_URL = 'http://127.0.0.1:8000/api';

export const authService = {
  // Login
  login: async (username, password) => {
    const response = await axiosInstance.post('/token/', {
      username,
      password,
    });
    return response.data;
  },

  // Registro
  register: async (userData) => {
    const response = await axiosInstance.post('/accounts/api/users/', userData);
    return response.data;
  },

  // Obtener perfil del usuario actual
  getProfile: async () => {
    const response = await axiosInstance.get('/accounts/api/users/me/');
    return response.data;
  },

  // Actualizar perfil
  updateProfile: async (userData) => {
    const response = await axiosInstance.patch('/accounts/api/users/me/', userData);
    return response.data;
  },

  // Cambiar contraseña
  changePassword: async (passwordData) => {
    const response = await axiosInstance.post('/accounts/api/users/change_password/', passwordData);
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },

  // Obtener usuario almacenado
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};