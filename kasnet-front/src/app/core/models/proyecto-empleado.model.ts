export interface ProyectoEmpleado {
  idAsignacion: number;
  idProyecto: number;
  idEmpleado: number;
  rolProyecto?: string;
  fechaAsignacion: string; // LocalDate en backend
  nombreEmpleado?: string;
  apellidosEmpleado?: string;
}

export interface ProyectoEmpleadoCreacion {
  idProyecto: number;
  idEmpleado: number;
  rolProyecto?: string;
}
