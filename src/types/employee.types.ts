export interface Employee {
  id?: string;
  name: string;
  email: string;
  department_Id: string;
  department: string;
  position: string;
  position_Id: string;
}

export interface CreateEmployeeRequest {
  name: string;
  email: string;
  department_Id: string;
  department: string;
  position: string;
  position_Id: string;
}

export interface UpdateEmployeeRequest {
  id: string;
  name: string;
  email: string;
  department_Id: string;
  department: string;
  position: string;
  position_Id: string;
}

export interface UpdateEmployeePartialRequest {
  id: string;
  name: string;
  email: string;
  department: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface Position {
  id: string;
  name: string;
  departmentId: string;
}