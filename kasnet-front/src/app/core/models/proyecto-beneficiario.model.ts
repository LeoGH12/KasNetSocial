export interface ProyectoBeneficiario {
  idInscripcion: number;
  idProyecto: number;
  idBeneficiario: number;
  fechaInscripcion: string; // LocalDate en backend
  estadoInscripcion: 'EN_CURSO' | 'FINALIZADO' | 'ABANDONO'; // ENUM
  progresoMediacion?: string;
  nombreBeneficiario?: string;
  apellidosBeneficiario?: string;
}

export interface ProyectoBeneficiarioCreacion {
  idProyecto: number;
  idBeneficiario: number;
  estadoInscripcion?: 'EN_CURSO' | 'FINALIZADO' | 'ABANDONO';
  progresoMediacion?: string;
}
