import apiClient from './apiClient';

export const userService = {
  getUsuarios: async (tipoUsuario) => {
    const endpointPath = tipoUsuario === 'alumnos' ? '/alumnos' : '/admin/profesores';
    const response = await apiClient.get(endpointPath);
    return response.data;
  },

  updateUsuario: async (tipoUsuario, id, data) => {
    const endpointPath = tipoUsuario === 'alumnos' ? '/alumnos' : '/admin/profesores';
    const response = await apiClient.put(`${endpointPath}/${id}`, data);
    return response.data;
  },

  deleteUsuario: async (tipoUsuario, id) => {
    const endpointPath = tipoUsuario === 'alumnos' ? '/alumnos' : '/admin/profesores';
    const response = await apiClient.delete(`${endpointPath}/${id}`);
    return response.data;
  },

  // Fallback specific for professors as seen in original code
  deleteProfesorAdmin: async (id) => {
    const response = await apiClient.delete(`/admin/${id}`);
    return response.data;
  },

  deleteAlumno: async (id) => {
    return apiClient.delete(`/alumnos/${id}`);
  },
};
