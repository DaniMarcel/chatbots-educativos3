import apiClient from './apiClient';

const courseService = {
  getAniosAcademicos: async () => {
    const response = await apiClient.get('/cursos/anios-academicos');
    return response.data;
  },

  agregarAnioAcademico: async (anio) => {
    const response = await apiClient.post('/cursos/anios-academicos', { anio });
    return response.data;
  },

  // Obtener cursos de un profesor
  getCursos: async (profesorId) => {
    const url = `/cursos${profesorId ? `?profesor=${encodeURIComponent(profesorId)}` : ''}`;
    const response = await apiClient.get(url);
    return response.data;
  },

  // Obtener un curso detallado (con alumnos populados)
  getCursoDetallado: async (cursoId) => {
    const response = await apiClient.get(`/cursos/${cursoId}?populate=1`);
    return response.data;
  },

  // Crear un nuevo curso
  crearCurso: async (cursoData) => {
    const response = await apiClient.post('/cursos', cursoData);
    return response.data;
  },

  // Eliminar un curso
  eliminarCurso: async (cursoId) => {
    const response = await apiClient.delete(`/cursos/${cursoId}`);
    return response.data;
  },

  // Asignar chatbot a un curso
  asignarChatbot: async (cursoId, chatbotId) => {
    const response = await apiClient.post(`/cursos/${cursoId}/chatbot`, { chatbotId });
    return response.data;
  },

  // Obtener alumnos (del profesor actual)
  getMisAlumnos: async () => {
    const response = await apiClient.get('/alumnos');
    return response.data;
  },

  // Inscribir alumnos a un curso
  inscribirAlumnos: async (cursoId, alumnoIds) => {
    const response = await apiClient.post(`/cursos/${cursoId}/alumnos`, { alumnoIds });
    return response.data;
  },

  // Habilitar o deshabilitar varios alumnos en el curso
  setAccesoMasivo: async (cursoId, alumnoIds, habilitar) => {
    const response = await apiClient.post(`/cursos/${cursoId}/alumnos/acceso-masivo`, {
      alumnoIds,
      habilitar,
    });
    return response.data;
  },

  // Desinscribir alumno de un curso
  desinscribirAlumno: async (cursoId, alumnoId) => {
    const response = await apiClient.delete(`/cursos/${cursoId}/alumnos/${alumnoId}`);
    return response.data;
  },

  // Obtener chatbots disponibles
  getChatbots: async () => {
    const response = await apiClient.get('/chatbots');
    return response.data;
  },
};

export default courseService;
