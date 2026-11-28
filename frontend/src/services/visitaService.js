import apiClient from './apiClient';

const visitaService = {
  // Obtener configuración del panel de visita
  getConfig: async () => {
    const response = await apiClient.get('/guest-panel', { skipAuth: true });
    return response.data;
  },
};

export default visitaService;
