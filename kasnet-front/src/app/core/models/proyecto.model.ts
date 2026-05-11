export interface Proyecto {
  idProyecto: number;
  nombre: string;
  descripcion?: string;
  fechaInicio: string; // LocalDate en backend
  fechaFin?: string; // LocalDate en backend, puede ser null
  estado: 'ACTIVO' | 'FINALIZADO' | 'CANCELADO'; // ENUM
}

export interface ProyectoCreacion {
  nombre: string;
  descripcion?: string;
  fechaInicio: string;
  fechaFin?: string;
  estado?: 'ACTIVO' | 'FINALIZADO' | 'CANCELADO'; // Opcional, por defecto ACTIVO
}
