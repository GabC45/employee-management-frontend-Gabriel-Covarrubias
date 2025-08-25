import axios from 'axios';

const API_BASE_URL = '';

// Creamos una instancia de Axios
export const api = axios.create({
  baseURL: API_BASE_URL, // Dirección base para todas las solicitudes
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Aquí podemos manejar errores globales
api.interceptors.response.use(
  (response) => response, // Si todo está bien, devolvemos la respuesta tal cual
  (error) => {
    if (error.response?.status === 401) {
      // 401 = no autorizado, posiblemente token expirado o inválido
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
