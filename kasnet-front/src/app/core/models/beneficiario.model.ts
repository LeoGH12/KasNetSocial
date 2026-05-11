export interface Beneficiario {
  idBeneficiario: number;
  idTutor?: number; // Puede ser null
  dni?: string;
  nombre: string;
  apellidos: string;
  fechaNacimiento: string; // LocalDate en backend
  telefono?: string;
  email?: string;
  direccion?: string;
  situacionLaboral?: 'DESEMPLEADO' | 'ESTUDIANTE' | 'EMPLEADO' | 'JUBILADO' | 'OTRO'; // ENUM
  estado: 'ACTIVO' | 'BAJA'; // ENUM
  fechaBaja?: string; // LocalDate en backend, puede ser null
  motivoBaja?: string;
}

export interface BeneficiarioCreacion {
  idTutor?: number;
  dni?: string;
  nombre: string;
  apellidos: string;
  fechaNacimiento: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  situacionLaboral?: 'DESEMPLEADO' | 'ESTUDIANTE' | 'EMPLEADO' | 'JUBILADO' | 'OTRO';
  estado?: 'ACTIVO' | 'BAJA'; // Por defecto ACTIVO
  fechaBaja?: string;
  motivoBaja?: string;
}
