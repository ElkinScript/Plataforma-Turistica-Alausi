import axiosInstance from './axios';

export const providerService = {
  // Listar todos los prestadores
  getAll: async (params = {}) => {
    const response = await axiosInstance.get('/tourism/api/providers/', { params });
    return response.data;
  },

  // Obtener prestador por slug
  getBySlug: async (slug) => {
    const response = await axiosInstance.get(`/tourism/api/providers/${slug}/`);
    return response.data;
  },

  // Obtener servicios de un prestador
  getServices: async (slug) => {
    const response = await axiosInstance.get(`/tourism/api/providers/${slug}/services/`);
    return response.data;
  },

  // Obtener mi perfil de prestador
  getMyProfile: async () => {
    const response = await axiosInstance.get('/tourism/api/providers/my_profile/');
    return response.data;
  },

  // Crear prestador
  create: async (providerData) => {
    const response = await axiosInstance.post('/tourism/api/providers/', providerData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Actualizar prestador
  update: async (slug, providerData) => {
    const response = await axiosInstance.patch(`/tourism/api/providers/${slug}/`, providerData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};