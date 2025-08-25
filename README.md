Sistema de Gestión de Empleados – Gabriel Covarrubias 

Descripción 
Este proyecto es un frontend para un sistema de gestión de empleados, que permite:
- Autenticación de usuarios mediante login con validación de campos. 
- Operaciones CRUD completas sobre empleados: crear, leer, actualizar y eliminar.

Uso de React, TypeScript, Css y MUI. Manejo seguro de tokens de autenticación para proteger la sesión del usuario. 

El frontend se conecta a la API proporcionada por SCM LATAM: https://github.com/GuillermoGodoy/EmployeeAPI Tecnologías utilizadas 

Frontend: React, TypeScript, Css 
UI: Material UI (MUI) 
Gestión de estado: React hooks (useState, useEffect) y hooks (useAuth, useEmployees) 
Consumo de API: Axios (api.ts) 
Validaciones: Validaciones de campos en login y formularios de empleados.
 
Funcionalidades: 
- Formulario de login con validación de campos obligatorios. 
- Gestión de empleados (CRUD) 
- Lista de empleados con filtros por departamento. 
- Creación de nuevos empleados. 
- Edición de empleados existentes. 
- Eliminación de empleados con confirmación. 
- Redirección al login si el token es inválido o expira. 

Instalación y ejecución Clona el repositorio: 
git clone https://github.com/GabC45/employee-management-frontend-Gabriel-Covarrubias.git 

cd employee-management 

Instala dependencias: 
npm install 

Ejecuta la aplicación: 
npm start 

Abre tu navegador en http://localhost:3000 

Se optó por un diseño simple que sea fácil e intuitivo de usar. Se utilizó React con TypeScript para seguridad, MUI para una interfaz profesional, hooks personalizados (useAuth y useEmployees) para centralizar lógica y reutilizar código, Axios con interceptors para manejo de token y errores de autenticación, y validaciones del lado del cliente para mejorar la experiencia de usuario.