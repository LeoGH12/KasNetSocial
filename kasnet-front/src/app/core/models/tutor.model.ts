export interface Tutor {
  idTutor: number;
  dni?: string;
  nombre: string;
  apellidos: string;
  telefono: string;
  email?: string;
}

export interface TutorCreacion {
  dni?: string;
  nombre: string;
  apellidos: string;
  telefono: string;
  email?: string;
}
