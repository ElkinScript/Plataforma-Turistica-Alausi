import axiosInstance from './axios';

export const messageService = {
  // Listar mensajes (solo para prestadores autenticados)
  getAll: async () => {
    const response = await axiosInstance.get('/tourism/api/messages/');
    return response.data;
  },

  // Enviar mensaje
  send: async (messageData) => {
    const response = await axiosInstance.post('/tourism/api/messages/', messageData);
    return response.data;
  },

  // Marcar como leído
  markAsRead: async (id) => {
    const response = await axiosInstance.post(`/tourism/api/messages/${id}/mark_read/`);
    return response.data;
  },
};