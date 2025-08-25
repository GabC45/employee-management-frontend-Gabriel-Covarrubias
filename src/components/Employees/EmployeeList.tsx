import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Button, IconButton,
  Chip, Alert, CircularProgress, TextField, MenuItem, Stack, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Paper, Avatar, Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import {
  Edit,Delete, Add, FilterList, Refresh, Person, Email, Business, Work,
} from '@mui/icons-material';
import { Employee, Department } from '../../types/employee.types';
import { employeeService } from '../../services/employeeService';
import { EmployeeForm } from './EmployeeForm';

export const EmployeeList: React.FC = () => {
  // Estado de la lista de empleados y datos auxiliares
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  // Estado de carga y errores
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Estados para eliminar empleado
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  // Estados para crear/editar empleado
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

  // Paginación - rowsPerPage fijo en 10
  const [page, setPage] = useState(0);
  const rowsPerPage = 10; // Constante fija

  // Búsqueda rápida
  const [searchQuery, setSearchQuery] = useState('');

  // Filtros
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    departmentName: '',
    positionName: '',
  });

  // Cargar empleados y departamentos al iniciar
  useEffect(() => {
    loadEmployees();
    loadDepartments();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getAll(
        filters.departmentName || undefined,
        filters.positionName || undefined
      );
      setEmployees(data);
      setPage(0);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar empleados');
    } finally {
      setLoading(false);
    }
  };

  const loadDepartments = async () => {
    try {
      const data = await employeeService.getDepartments();
      setDepartments(data);
    } catch (err) {
      console.error('Error cargando departamentos:', err);
    }
  };

  // Abrir formulario en modo creación
  const handleCreateEmployee = () => {
    setEmployeeToEdit(null);
    setFormDialogOpen(true);
  };

  // Abrir formulario en modo edición
  const handleEdit = (employee: Employee) => {
    setEmployeeToEdit(employee);
    setFormDialogOpen(true);
  };

  // Cerrar formulario
  const handleFormClose = () => {
    setFormDialogOpen(false);
    setEmployeeToEdit(null);
  };

  // Recargar empleados al guardar
  const handleFormSuccess = () => {
    loadEmployees();
  };

  // Preparar eliminación de un empleado
  const handleDeleteClick = (employee: Employee) => {
    setEmployeeToDelete(employee);
    setDeleteDialogOpen(true);
  };

  // Confirmar eliminación
  const handleDeleteConfirm = async () => {
    if (!employeeToDelete?.id) return;

    try {
      await employeeService.delete(employeeToDelete.id);
      setEmployees(prev => prev.filter(emp => emp.id !== employeeToDelete.id));
      setDeleteDialogOpen(false);
      setEmployeeToDelete(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar empleado');
    }
  };

  // Aplicar filtros y recargar
  const applyFilters = async () => {
    await loadEmployees();
    setFilterDialogOpen(false);
  };

  const clearFilters = () => {
    setFilters({ departmentName: '', positionName: '' });
  };

  // Cambiar página - removido el handler de rowsPerPage
  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);

  // Filtrar empleados por búsqueda
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Paginación aplicada
  const paginatedEmployees = filteredEmployees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Gestión de Empleados
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {filteredEmployees.length} empleado
            {filteredEmployees.length !== 1 ? 's' : ''} encontrado
            {filteredEmployees.length !== 1 ? 's' : ''}
          </Typography>
        </Box>

        {/* Acciones rápidas */}
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            size="small"
            placeholder="Buscar empleado..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="outlined" startIcon={<FilterList />} onClick={() => setFilterDialogOpen(true)}>
            Filtros
          </Button>
          <Button variant="outlined" startIcon={<Refresh />} onClick={loadEmployees} disabled={loading}>
            Actualizar
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={handleCreateEmployee}>
            Nuevo Empleado
          </Button>
        </Stack>
      </Box>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Tabla de empleados */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Empleado</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Departamento</TableCell>
                    <TableCell>Posición</TableCell>
                    <TableCell align="center">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedEmployees.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <Typography variant="body2" color="text.secondary">
                          No hay empleados para mostrar
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedEmployees.map((employee) => (
                      <TableRow key={employee.id} hover>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              <Person />
                            </Avatar>
                            <Box>
                              <Typography variant="body1" fontWeight="medium">
                                {employee.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                ID: {employee.id}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Email fontSize="small" color="action" />
                            <Typography variant="body2">{employee.email}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={employee.department}
                            color="primary"
                            variant="outlined"
                            size="small"
                            icon={<Business />}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={employee.position}
                            color="secondary"
                            variant="outlined"
                            size="small"
                            icon={<Work />}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Stack direction="row" spacing={1} justifyContent="center">
                            <IconButton size="small" color="primary" onClick={() => handleEdit(employee)}>
                              <Edit />
                            </IconButton>
                            <IconButton size="small" color="error" onClick={() => handleDeleteClick(employee)}>
                              <Delete />
                            </IconButton>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              {/* Paginación sin opción de cambiar filas por página */}
              <TablePagination
                component="div"
                count={filteredEmployees.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPageOptions={[]} // Array vacío oculta el selector
                labelDisplayedRows={({ from, to, count }) => 
                  `${from}-${to} de ${count !== -1 ? count : `más de ${to}`}`
                }
              />
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Formulario */}
      <EmployeeForm
        open={formDialogOpen}
        onClose={handleFormClose}
        onSuccess={handleFormSuccess}
        employee={employeeToEdit}
      />

      {/* Diálogo de eliminación */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Seguro que quieres eliminar a <strong>{employeeToDelete?.name}</strong>?
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo de filtros */}
      <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Filtrar empleados</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                select
                label="Departamento"
                value={filters.departmentName}
                onChange={(e) => setFilters((prev) => ({ ...prev, departmentName: e.target.value }))}
              >
                <MenuItem value="">Todos los departamentos</MenuItem>
                {departments.map((dept) => (
                  <MenuItem key={dept.id} value={dept.name}>
                    {dept.name}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterDialogOpen(false)}>Cancelar</Button>
          <Button onClick={clearFilters} color="secondary">
            Limpiar
          </Button>
          <Button onClick={applyFilters} variant="contained">
            Aplicar filtros
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};