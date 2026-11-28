import apiClient from './apiClient';

const alumnoService = {
  // Obtener perfil del alumno
  getPerfil: async () => {
    const response = await apiClient.get('/alumnos/me');
    return response.data;
  },

  // Obtener chatbots y videos permitidos
  getPermitidos: async () => {
    const response = await apiClient.get('/mis-chatbots-permitidos');
    return response.data;
  },
};

export default alumnoService;
