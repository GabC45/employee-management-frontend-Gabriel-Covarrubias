import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Box, Stack, Typography,
  Alert, CircularProgress, Divider,
} from '@mui/material';
import { Person, Email, Business, Work, Save, Cancel } from '@mui/icons-material';
import { Employee, CreateEmployeeRequest, UpdateEmployeeRequest, Department, Position } from '../../types/employee.types';
import { employeeService } from '../../services/employeeService';

interface EmployeeFormProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  employee?: Employee | null; // Si existe -> edición, si no -> creación
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  open,
  onClose,
  onSuccess,
  employee = null,
}) => {
  const isEditMode = Boolean(employee);

  // Estado del formulario
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department_Id: '',
    position_Id: '',
  });

  // Datos auxiliares
  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [loadingPositions, setLoadingPositions] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Cada vez que se abre el modal, cargamos datos
  useEffect(() => {
    if (!open) return;

    loadDepartments();

    if (isEditMode && employee) {
      // Si es edición, llenamos con sus datos
      setFormData({
        name: employee.name,
        email: employee.email,
        department_Id: employee.department_Id,
        position_Id: employee.position_Id,
      });
      if (employee.department_Id) {
        loadPositions(employee.department_Id);
      }
    } else {
      // Si es nuevo, limpiamos
      resetForm();
    }
  }, [open, employee]);

  // Cargar departamentos desde la API
  const loadDepartments = async () => {
    try {
      const data = await employeeService.getDepartments();
      setDepartments(data);
    } catch (err) {
      console.error('Error cargando departamentos:', err);
    }
  };

  // Cargar posiciones del departamento elegido
  const loadPositions = async (departmentId: string) => {
    if (!departmentId) {
      setPositions([]);
      return;
    }
    setLoadingPositions(true);
    try {
      const data = await employeeService.getPositionsByDepartment(departmentId);
      setPositions(data);
    } catch (err) {
      console.error('Error cargando posiciones:', err);
      setPositions([]);
    } finally {
      setLoadingPositions(false);
    }
  };

  // Limpiar formulario
  const resetForm = () => {
    setFormData({ name: '', email: '', department_Id: '', position_Id: '' });
    setPositions([]);
    setErrors({});
    setSubmitError(null);
  };

  // Validaciones
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (formData.name.trim().length < 2) newErrors.name = 'El nombre debe tener al menos 2 caracteres';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) newErrors.email = 'El email es obligatorio';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Formato de email inválido';

    if (!formData.department_Id) newErrors.department_Id = 'Selecciona un departamento';
    if (!formData.position_Id) newErrors.position_Id = 'Selecciona una posición';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Cuando cambia un campo
  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => {
      const { [field]: _, ...rest } = prev;
      return rest;
    });

    if (field === 'department_Id') {
      setFormData(prev => ({ ...prev, position_Id: '' }));
      loadPositions(value);
    }
  };

  // Guardar empleado (crear o actualizar)
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setSubmitError(null);

    try {
      const department = departments.find(d => d.id === formData.department_Id);
      const position = positions.find(p => p.id === formData.position_Id);

      if (!department || !position) throw new Error('Datos incompletos');

      if (isEditMode && employee) {
        const updateData: UpdateEmployeeRequest = {
          id: employee.id!,
          ...formData,
          department: department.name,
          position: position.name,
          email: formData.email.trim().toLowerCase(),
        };
        await employeeService.update(employee.id!, updateData);
      } else {
        const createData: CreateEmployeeRequest = {
          ...formData,
          department: department.name,
          position: position.name,
          email: formData.email.trim().toLowerCase(),
        };
        await employeeService.create(createData);
      }

      onSuccess();
      handleClose();
    } catch (err: any) {
      console.error('Error guardando empleado:', err);
      setSubmitError(err.response?.data?.message || `Error al ${isEditMode ? 'actualizar' : 'crear'} empleado`);
    } finally {
      setLoading(false);
    }
  };

  // Cerrar modal
  const handleClose = () => {
    if (!loading) {
      resetForm();
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 2 } }}>
      {/* Título */}
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Person color="primary" />
          <Typography variant="h5">{isEditMode ? 'Editar Empleado' : 'Nuevo Empleado'}</Typography>
        </Box>
        {isEditMode && employee && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Editando: {employee.name}
          </Typography>
        )}
      </DialogTitle>

      <Divider />

      {/* Contenido */}
      <DialogContent sx={{ py: 3 }}>
        {submitError && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setSubmitError(null)}>
            {submitError}
          </Alert>
        )}

        <Stack spacing={3}>
          {/* Información personal del empleado*/}
          <Box>
            <Typography variant="h6" color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Person fontSize="small" /> Información Personal
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="Nombre completo"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                error={!!errors.name}
                helperText={errors.name}
                placeholder="Ej: Juan Pérez"
                fullWidth
              />
              <TextField
                label="Correo electrónico"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                placeholder="Ej: juan.perez@empresa.com"
                fullWidth
              />
            </Stack>
          </Box>

          {/* Información laboral */}
          <Box>
            <Typography variant="h6" color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Business fontSize="small" /> Información Laboral
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                select
                label="Departamento"
                value={formData.department_Id}
                onChange={(e) => handleChange('department_Id', e.target.value)}
                error={!!errors.department_Id}
                helperText={errors.department_Id}
                fullWidth
              >
                <MenuItem value=""><em>Seleccionar departamento</em></MenuItem>
                {departments.map((dept) => (
                  <MenuItem key={dept.id} value={dept.id}>{dept.name}</MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Posición"
                value={formData.position_Id}
                onChange={(e) => handleChange('position_Id', e.target.value)}
                error={!!errors.position_Id}
                helperText={errors.position_Id || (!formData.department_Id ? 'Selecciona primero un departamento' : '')}
                disabled={!formData.department_Id || loadingPositions}
                fullWidth
              >
                <MenuItem value=""><em>Seleccionar posición</em></MenuItem>
                {positions.map((pos) => (
                  <MenuItem key={pos.id} value={pos.id}>{pos.name}</MenuItem>
                ))}
              </TextField>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <Divider />

      {/* Acciones */}
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} disabled={loading} startIcon={<Cancel />}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading} startIcon={loading ? <CircularProgress size={20} /> : <Save />}>
          {loading ? (isEditMode ? 'Actualizando...' : 'Creando...') : (isEditMode ? 'Actualizar' : 'Crear Empleado')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
