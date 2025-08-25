import { useState, useEffect } from 'react';
import { authService } from '../services/authService';

// Hook personalizado para manejar autenticación
export const useAuth = () => {
  // Estado que indica si el usuario está autenticado
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);
      setIsLoading(false); // Ya terminamos de verificar
    };

    checkAuth();
  }, []);

  // Función para iniciar sesión
  const login = async (username: string, password: string) => {
    try {
      const response = await authService.login({ username, password });
      // Guardamos el token recibido para futuras solicitudes
      authService.setToken(response.token);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error: any) {
      // Mensaje de retorno si algo falla
      return { 
        success: false, 
        error: error.response?.data?.message || 'Error al iniciar sesión' 
      };
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    isLoading,
    login,
    logout
  };
};
