import axiosInstance from './axios';

export const serviceService = {
  // Listar todos los servicios
  getAll: async (params = {}) => {
    const response = await axiosInstance.get('/tourism/api/services/', { params });
    return response.data;
  },

  // Obtener servicio por slug
  getBySlug: async (slug) => {
    const response = await axiosInstance.get(`/tourism/api/services/${slug}/`);
    return response.data;
  },

  // Servicios destacados
  getFeatured: async () => {
    const response = await axiosInstance.get('/tourism/api/services/featured/');
    return response.data;
  },

  // Servicios populares
  getPopular: async () => {
    const response = await axiosInstance.get('/tourism/api/services/popular/');
    return response.data;
  },

  // Crear servicio
  create: async (serviceData) => {
    const response = await axiosInstance.post('/tourism/api/services/', serviceData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Actualizar servicio
  update: async (slug, serviceData) => {
    const response = await axiosInstance.patch(`/tourism/api/services/${slug}/`, serviceData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Eliminar servicio
  delete: async (slug) => {
    const response = await axiosInstance.delete(`/tourism/api/services/${slug}/`);
    return response.data;
  },

  // Agregar reseña
  addReview: async (slug, reviewData) => {
    const response = await axiosInstance.post(`/tourism/api/services/${slug}/add_review/`, reviewData);
    return response.data;
  },
};