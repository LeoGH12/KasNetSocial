import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Fichaje } from '../models/fichaje.model';
import { AuthService } from '../auth/auth';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Fichaje.
 */
@Injectable({
  providedIn: 'root',
})
export class FichajeService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly API_URL = 'http://localhost:8080/api/fichajes';

  iniciarFichaje(): Observable<Fichaje> {
    const idEmpleado = this.authService.obtenerIdEmpleado();
    if (!idEmpleado) {
      throw new Error('No se pudo obtener el ID del empleado para fichar.');
    }
    return this.http.post<Fichaje>(`${this.API_URL}/iniciar`, { idEmpleado });
  }

  cerrarFichaje(idFichaje: number, observaciones?: string): Observable<Fichaje> {
    const body = observaciones ? { observaciones } : {};
    return this.http.put<Fichaje>(`${this.API_URL}/${idFichaje}/cerrar`, body);
  }
  obtenerFichajeAbierto(): Observable<Fichaje | null> {
    const idEmpleado = this.authService.obtenerIdEmpleado();
    if (!idEmpleado) {
      return of(null);
    }
    return this.http
      .get<Fichaje>(`${this.API_URL}/empleado/${idEmpleado}/abierto`, { observe: 'response' })
      .pipe(
        map((res) => res.body ?? null),
        catchError(() => of(null)),
      );
  }

  getFichajes(): Observable<Fichaje[]> {
    const roles = this.authService.getRoles();

    if (roles.includes('ROLE_ADMIN')) {
      return this.http.get<Fichaje[]>(this.API_URL);
    }

    const idEmpleado = this.authService.obtenerIdEmpleado();
    if (idEmpleado) {
      return this.http.get<Fichaje[]>(`${this.API_URL}/empleado/${idEmpleado}`);
    }
    return of([]);
  }

  getFichajesPorEmpleado(idEmpleado: number): Observable<Fichaje[]> {
    return this.http.get<Fichaje[]>(`${this.API_URL}/empleado/${idEmpleado}`);
  }

  deleteFichaje(idFichaje: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${idFichaje}`);
  }

  actualizarObservacion(idFichaje: number, observaciones: string): Observable<Fichaje> {
    return this.http.put<Fichaje>(`${this.API_URL}/${idFichaje}/observacion`, { observaciones });
  }
}