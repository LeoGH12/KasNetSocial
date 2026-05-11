import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado, EmpleadoCreacion } from '../models/empleado.model';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Empleado.
 */
@Injectable({
  providedIn: 'root',
})
export class EmpleadoService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/empleados';

  
  obtenerTodosEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.API_URL);
  }

  
  obtenerEmpleadoPorId(id: number): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.API_URL}/${id}`);
  }

  
  crearEmpleado(empleado: EmpleadoCreacion): Observable<Empleado> {
    return this.http.post<Empleado>(this.API_URL, empleado);
  }

  
  actualizarEmpleado(id: number, empleado: EmpleadoCreacion): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.API_URL}/${id}`, empleado);
  }

  
  eliminarEmpleado(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
