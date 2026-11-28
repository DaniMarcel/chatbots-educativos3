import apiClient from './apiClient';

const authService = {
  // Login Alumno
  loginAlumno: async (rut) => {
    const response = await apiClient.post('/login', { rut }, { skipAuth: true });
    return response.data;
  },

  // Login Admin/Profesor
  loginAdmin: async (rut, contrasena) => {
    const response = await apiClient.post('/admin/login', { rut, contrasena }, { skipAuth: true });
    return response.data;
  },

  // Registro Alumno
  registroAlumno: async (alumnoData, token) => {
    const config = token ? { headers: { Authorization: `Bearer ${token}` } } : undefined;
    const response = await apiClient.post('/registro', alumnoData, config);
    return response.data;
  },

  // Registro masivo de alumnos
  registroMasivoAlumnos: async (alumnos) => {
    const response = await apiClient.post('/registro/masivo', { alumnos });
    return response.data;
  },

  // Recuperar Contraseña
  recuperarContrasena: async (correo) => {
    const response = await apiClient.post('/password/forgot', { correo }, { skipAuth: true });
    return response.data;
  },
};

export default authService;
