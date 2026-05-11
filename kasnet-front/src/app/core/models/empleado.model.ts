export interface Empleado {
  idEmpleado: number;
  idUsuario?: number; // Puede ser opcional si no está vinculado a un usuario del sistema
  dni: string;
  nombre: string;
  apellidos: string;
  telefono?: string;
  emailPersonal?: string;
  tipoPersonal: 'CONTRATADO' | 'VOLUNTARIO'; // ENUM
  fechaContratacion?: string; // LocalDate en backend, string en frontend
  estado: 'ACTIVO' | 'BAJA_MEDICA' | 'BAJA_DEFINITIVA' | 'VACACIONES' | 'EXCEDENCIA'; // ENUM
}

export interface EmpleadoCreacion {
  idUsuario?: number; // Opcional, para vincular a un usuario existente
  dni: string;
  nombre: string;
  apellidos: string;
  telefono?: string;
  emailPersonal?: string;
  tipoPersonal: 'CONTRATADO' | 'VOLUNTARIO';
  fechaContratacion?: string;
  estado: 'ACTIVO' | 'BAJA_MEDICA' | 'BAJA_DEFINITIVA' | 'VACACIONES' | 'EXCEDENCIA';
}
