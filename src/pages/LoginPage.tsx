// src/pages/LoginPage.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { LoginForm } from '../components/Login/LoginForm';
import { authService } from '../services/authService';

export const LoginPage: React.FC = () => {
  // Si ya está autenticado, redirigir al dashboard
  if (authService.isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSuccess = () => {
    // Redirigir al dashboard después del login exitoso
    window.location.href = '/dashboard';
  };

  return <LoginForm onLoginSuccess={handleLoginSuccess} />;
};

