export interface Usuario {
  idUsuario: number;
  email: string;
  rol: string;
  fechaCreacion: string; // Puede venir como string desde el JSON de Spring Boot
}
