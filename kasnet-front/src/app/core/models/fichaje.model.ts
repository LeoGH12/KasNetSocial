export interface Fichaje {
  idFichaje: number;
  idEmpleado: number;
  nombreEmpleado?: string;
  fecha: string;
  horaEntrada: string;
  horaSalida?: string;
  observaciones?: string;
}
