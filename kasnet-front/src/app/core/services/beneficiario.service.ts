import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beneficiario, BeneficiarioCreacion } from '../models/beneficiario.model';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Beneficiario.
 */
@Injectable({
  providedIn: 'root',
})
export class BeneficiarioService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/beneficiarios';

  obtenerTodosBeneficiarios(): Observable<Beneficiario[]> {
    return this.http.get<Beneficiario[]>(this.API_URL);
  }

  obtenerBeneficiarioPorId(id: number): Observable<Beneficiario> {
    return this.http.get<Beneficiario>(`${this.API_URL}/${id}`);
  }

  
  obtenerBeneficiariosPorTutor(idTutor: number): Observable<Beneficiario[]> {
    return this.http.get<Beneficiario[]>(`${this.API_URL}/tutor/${idTutor}`);
  }

  crearBeneficiario(beneficiario: BeneficiarioCreacion): Observable<Beneficiario> {
    return this.http.post<Beneficiario>(this.API_URL, beneficiario);
  }

  actualizarBeneficiario(id: number, beneficiario: BeneficiarioCreacion): Observable<Beneficiario> {
    return this.http.put<Beneficiario>(`${this.API_URL}/${id}`, beneficiario);
  }

  eliminarBeneficiario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
