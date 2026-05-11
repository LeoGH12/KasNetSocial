import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tutor, TutorCreacion } from '../models/tutor.model';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Tutor.
 */
@Injectable({
  providedIn: 'root',
})
export class TutorService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/tutores';

  
  obtenerTodosTutores(): Observable<Tutor[]> {
    return this.http.get<Tutor[]>(this.API_URL);
  }

  
  obtenerTutorPorId(id: number): Observable<Tutor> {
    return this.http.get<Tutor>(`${this.API_URL}/${id}`);
  }

  
  crearTutor(tutor: TutorCreacion): Observable<Tutor> {
    return this.http.post<Tutor>(this.API_URL, tutor);
  }

  
  actualizarTutor(id: number, tutor: TutorCreacion): Observable<Tutor> {
    return this.http.put<Tutor>(`${this.API_URL}/${id}`, tutor);
  }

  
  eliminarTutor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
