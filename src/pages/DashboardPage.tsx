import React from 'react';
import {
  Box, AppBar, Toolbar, Typography, Button, Container,
} from '@mui/material';
import { ExitToApp } from '@mui/icons-material';
import { authService } from '../services/authService';
import { EmployeeList } from '../components/Employees/EmployeeList';

// Página principal del dashboard del sistema de gestión de empleados
export const DashboardPage: React.FC = () => {
  const handleLogout = () => {
    authService.logout();
    window.location.href = '/login';
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* NavBar */}
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Sistema de Gestión de Empleados
          </Typography>

          {/* Botón para cerrar sesión */}
          <Button 
            color="inherit" 
            onClick={handleLogout}
            startIcon={<ExitToApp />}
          >
            Cerrar Sesión
          </Button>
        </Toolbar>
      </AppBar>

      {/* Contenedor principal donde se muestra la lista de empleados */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <EmployeeList />
      </Container>
    </Box>
  );
};
