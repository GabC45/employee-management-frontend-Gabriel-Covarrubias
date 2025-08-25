import React, { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography, Alert, InputAdornment,
  IconButton, CircularProgress, Container
} from '@mui/material';
import {
  Visibility, VisibilityOff, Person, Lock,
  Login as LoginIcon
} from '@mui/icons-material';
import { authService } from '../../services/authService';
import { LoginCredentials } from '../../types/auth.types';
import './LoginForm.css';

interface LoginFormProps {
  onLoginSuccess: () => void; // Se ejecuta cuando el login es exitoso
}

// Estructura de los posibles errores del formulario
interface FormErrors {
  username?: string;
  password?: string;
  general?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  // Estado para guardar los datos de usuario y contraseña
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: ''
  });

  // Estado para manejar errores en el formulario
  const [errors, setErrors] = useState<FormErrors>({});
  // Estado para mostrar/ocultar contraseña
  const [showPassword, setShowPassword] = useState(false);
  // Estado para indicar si se está procesando el login
  const [isLoading, setIsLoading] = useState(false);

  // Valida los campos del formulario antes de enviar
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!credentials.username.trim()) newErrors.username = 'El nombre de usuario es requerido';
    if (!credentials.password) newErrors.password = 'La contraseña es requerida';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Maneja cambios en los inputs (usuario y contraseña)
  const handleInputChange = (field: 'username' | 'password') => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCredentials(prev => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  // Maneja el envío del formulario de login
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return; // Si hay errores, no continuar
    setIsLoading(true);
    setErrors({});
    try {
      // Llamada al servicio de autenticación
      const response = await authService.login(credentials);
      authService.setToken(response.token);
      onLoginSuccess();
    } catch (error: any) {
      // Manejo de errores dependiendo de la respuesta del servidor
      let errorMessage = 'Error al iniciar sesión. Intenta nuevamente.';
      if (error.response?.status === 401) errorMessage = 'Credenciales incorrectas.';
      else if (error.response?.status === 500) errorMessage = 'Error del servidor.';
      else if (error.message === 'Network Error') errorMessage = 'No se puede conectar al servidor.';
      setErrors({ general: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box className="login-container">
        <Card className="login-card">
          <CardContent className="login-card-content">
            <Box className="login-header">
              <Box className="login-icon-wrapper">
                <LoginIcon sx={{ color: 'white', fontSize: 30 }} />
              </Box>
              <Typography variant="h4" className="login-title">
                Iniciar Sesión
              </Typography>
              <Typography variant="body2" color="text.secondary" className="login-subtitle">
                Accede al sistema de gestión de empleados
              </Typography>
            </Box>

            {errors.general && <Alert severity="error" sx={{ mb: 3 }}>{errors.general}</Alert>}

            {/* Formulario de login */}
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Usuario"
                value={credentials.username}
                onChange={handleInputChange('username')}
                error={!!errors.username}
                helperText={errors.username}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color={errors.username ? 'error' : 'action'} />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />

              <TextField
                fullWidth
                type={showPassword ? 'text' : 'password'}
                label="Contraseña"
                value={credentials.password}
                onChange={handleInputChange('password')}
                error={!!errors.password}
                helperText={errors.password}
                disabled={isLoading}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color={errors.password ? 'error' : 'action'} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      {/* Botón para mostrar/ocultar contraseña */}
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" disabled={isLoading}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 4 }}
              />

              {/* Botón de enviar */}
              <Button type="submit" fullWidth variant="contained" size="large" disabled={isLoading} className="login-button">
                {isLoading ? (
                  <Box display="flex" alignItems="center" gap={2}>
                    <CircularProgress size={20} color="inherit" />
                    Iniciando sesión...
                  </Box>
                ) : (
                  'Iniciar Sesión'
                )}
              </Button>
            </Box>

          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};
