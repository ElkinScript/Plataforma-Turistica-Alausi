import axiosInstance from './axios';

export const categoryService = {
  // Listar todas las categorías
  getAll: async () => {
    const response = await axiosInstance.get('/tourism/api/categories/');
    return response.data;
  },

  // Obtener categoría por slug
  getBySlug: async (slug) => {
    const response = await axiosInstance.get(`/tourism/api/categories/${slug}/`);
    return response.data;
  },
};