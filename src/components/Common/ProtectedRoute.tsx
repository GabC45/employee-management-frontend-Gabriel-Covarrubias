import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../../services/authService';

//Revisa que el usuario está autenticado, si no lo está, redirige a la página de login.

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};