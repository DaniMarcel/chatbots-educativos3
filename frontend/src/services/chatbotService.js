import apiClient from './apiClient';

const chatbotService = {
  // Obtener categorías (con conteo)
  getCategorias: async () => {
    try {
      const response = await apiClient.get('/chatbots/categories');
      return response.data;
    } catch (error) {
      // Fallback: obtener todos los chatbots y calcular categorías manualmente (lógica legacy)
      console.warn('Endpoint /categories falló, calculando localmente', error);
      try {
        const response = await apiClient.get('/chatbots');
        const data = response.data || [];
        if (!Array.isArray(data)) {
          return [];
        }
        const map = new Map();
        data.forEach((b) => {
          const c = b.categoria || 'Sin categoría';
          map.set(c, (map.get(c) || 0) + 1);
        });
        return Array.from(map.entries()).map(([nombre, count]) => ({ nombre, count }));
      } catch (err2) {
        console.error('chatbotService: fallback failed', err2);
        return [];
      }
    }
  },

  // Obtener chatbots por categoría
  getChatbots: async (categoria) => {
    const response = await apiClient.get(`/chatbots?categoria=${encodeURIComponent(categoria)}`);
    return response.data;
  },

  // Crear chatbot
  crearChatbot: async (chatbotData) => {
    const response = await apiClient.post('/chatbots', chatbotData);
    return response.data;
  },

  // Actualizar chatbot
  actualizarChatbot: async (id, chatbotData) => {
    const response = await apiClient.patch(`/chatbots/${id}`, chatbotData);
    return response.data;
  },

  // Eliminar chatbot
  eliminarChatbot: async (id) => {
    const response = await apiClient.delete(`/chatbots/${id}`);
    return response.data;
  },

  // Eliminar categoría
  eliminarCategoria: async (nombre) => {
    try {
      const response = await apiClient.delete(`/chatbot-categorias/${encodeURIComponent(nombre)}`);
      return response.data;
    } catch (error) {
      console.warn('No se pudo eliminar la categoría vía endpoint', error);
      throw error;
    }
  },
};

export default chatbotService;
