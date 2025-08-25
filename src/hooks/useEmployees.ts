import { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from '../types/employee.types';

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Función para cargar todos los empleados
  const loadEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getAll();
      setEmployees(data); // Guardamos los empleados obtenidos
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar empleados'); 
    } finally {
      setLoading(false); 
    }
  };

  // Función para crear un nuevo empleado
  const createEmployee = async (employeeData: CreateEmployeeRequest): Promise<boolean> => {
    try {
      const newEmployee = await employeeService.create(employeeData);
      setEmployees(prev => [...prev, newEmployee]); // Añadimos el nuevo empleado a la lista existente
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear empleado');
      return false;
    }
  };

  // Función para actualizar los datos de un empleado
  const updateEmployee = async (id: string, employeeData: UpdateEmployeeRequest): Promise<boolean> => {
    try {
      const updatedEmployee = await employeeService.update(id, employeeData);
      // Reemplazamos el empleado actualizado en la lista
      setEmployees(prev => prev.map(emp => emp.id === id ? updatedEmployee : emp));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al actualizar empleado');
      return false;
    }
  };

  // Función para eliminar un empleado por su id
  const deleteEmployee = async (id: string): Promise<boolean> => {
    try {
      await employeeService.delete(id);
      // Eliminamos el empleado de la lista
      setEmployees(prev => prev.filter(emp => emp.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar empleado');
      return false;
    }
  };

  const clearError = () => setError(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  // Retornamos estados y funciones para que los componentes puedan usar este hook
  return {
    employees,
    loading,
    error,
    loadEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    clearError
  };
};
