import { api } from './api';
import { 
  Employee, 
  CreateEmployeeRequest, 
  UpdateEmployeeRequest, 
  UpdateEmployeePartialRequest,
  Department,
  Position 
} from '../types/employee.types';

export const employeeService = {
  // Obtener todos los empleados
  getAll: async (departmentName?: string, positionName?: string): Promise<Employee[]> => {
    const params = new URLSearchParams();
    if (departmentName) params.append('departmentName', departmentName);
    if (positionName) params.append('positionName', positionName);
    
    const response = await api.get(`/api/employee?${params.toString()}`);
    return response.data;
  },

  // Obtener un empleado por ID
  getById: async (id: string): Promise<Employee> => {
    const response = await api.get(`/api/employee/${id}`);
    return response.data;
  },

  // Crear un nuevo empleado
  create: async (employee: CreateEmployeeRequest): Promise<Employee> => {
    const response = await api.post('/api/employee', employee);
    return response.data;
  },

  // Actualizar un empleado completo (PUT)
  update: async (id: string, employee: UpdateEmployeeRequest): Promise<Employee> => {
    const response = await api.put(`/api/employee/${id}`, employee);
    return response.data;
  },

  // Actualizar datos de un empleado (PATCH)
  updatePartial: async (id: string, employee: UpdateEmployeePartialRequest): Promise<Employee> => {
    const response = await api.patch(`/api/employee/${id}`, employee);
    return response.data;
  },

  // Eliminar un empleado
  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/employee/${id}`);
  },

  // Obtener todos los departamentos
  getDepartments: async (): Promise<Department[]> => {
    const response = await api.get('/api/employee/departments');
    return response.data;
  },

  // Obtener posiciones por departamento
  getPositionsByDepartment: async (departmentId: string): Promise<Position[]> => {
    const response = await api.get(`/api/employee/departments/${departmentId}/positions`);
    return response.data;
  }
};