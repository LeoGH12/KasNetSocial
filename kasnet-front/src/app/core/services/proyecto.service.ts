import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin as rxjsForkJoin, of } from 'rxjs'; // Importamos of
import { map, switchMap } from 'rxjs/operators'; // Importamos map y switchMap
import { Proyecto, ProyectoCreacion } from '../models/proyecto.model';
import { ProyectoEmpleado, ProyectoEmpleadoCreacion } from '../models/proyecto-empleado.model';
import { ProyectoBeneficiario, ProyectoBeneficiarioCreacion } from '../models/proyecto-beneficiario.model';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Proyecto.
 */
@Injectable({
  providedIn: 'root',
})
export class ProyectoService {
  private readonly http = inject(HttpClient);
  private readonly API_URL_PROYECTOS = 'http://localhost:8080/api/proyectos';
  private readonly API_URL_PROYECTOS_EMPLEADOS = 'http://localhost:8080/api/proyectos-empleados';
  private readonly API_URL_PROYECTOS_BENEFICIARIOS = 'http://localhost:8080/api/proyectos-beneficiarios';

  obtenerTodosProyectos(): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(this.API_URL_PROYECTOS);
  }

  obtenerProyectoPorId(id: number): Observable<Proyecto> {
    return this.http.get<Proyecto>(`${this.API_URL_PROYECTOS}/${id}`);
  }

  crearProyecto(proyecto: ProyectoCreacion): Observable<Proyecto> {
    return this.http.post<Proyecto>(this.API_URL_PROYECTOS, proyecto);
  }

  actualizarProyecto(id: number, proyecto: ProyectoCreacion): Observable<Proyecto> {
    return this.http.put<Proyecto>(`${this.API_URL_PROYECTOS}/${id}`, proyecto);
  }

  eliminarProyecto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL_PROYECTOS}/${id}`);
  }

  obtenerEquipoDeProyecto(idProyecto: number): Observable<ProyectoEmpleado[]> {
    return this.http.get<ProyectoEmpleado[]>(`${this.API_URL_PROYECTOS_EMPLEADOS}/proyecto/${idProyecto}`);
  }

  asignarEmpleadoAProyecto(asignacion: ProyectoEmpleadoCreacion): Observable<ProyectoEmpleado> {
    return this.http.post<ProyectoEmpleado>(this.API_URL_PROYECTOS_EMPLEADOS, asignacion);
  }

  eliminarAsignacionEmpleado(idAsignacion: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL_PROYECTOS_EMPLEADOS}/${idAsignacion}`);
  }

  obtenerParticipantesDeProyecto(idProyecto: number): Observable<ProyectoBeneficiario[]> {
    return this.http.get<ProyectoBeneficiario[]>(`${this.API_URL_PROYECTOS_BENEFICIARIOS}/proyecto/${idProyecto}`);
  }

  inscribirBeneficiarioEnProyecto(inscripcion: ProyectoBeneficiarioCreacion): Observable<ProyectoBeneficiario> {
    return this.http.post<ProyectoBeneficiario>(this.API_URL_PROYECTOS_BENEFICIARIOS, inscripcion);
  }

  eliminarInscripcionBeneficiario(idInscripcion: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL_PROYECTOS_BENEFICIARIOS}/${idInscripcion}`);
  }

  actualizarProgresoMediacion(idInscripcion: number, progresoMediacion: string): Observable<ProyectoBeneficiario> {
    return this.http.put<ProyectoBeneficiario>(
      `${this.API_URL_PROYECTOS_BENEFICIARIOS}/${idInscripcion}/progreso`,
      { progresoMediacion }
    );
  }


  obtenerProyectosDeBeneficiario(idBeneficiario: number): Observable<Proyecto[]> {
    return this.http.get<ProyectoBeneficiario[]>(`${this.API_URL_PROYECTOS_BENEFICIARIOS}/beneficiario/${idBeneficiario}`).pipe(
      switchMap(inscripciones => {
        if (inscripciones.length === 0) {
          return of([]); // Retorna un Observable de un array vacío si no hay inscripciones
        }
        const projectObservables = inscripciones.map(inscripcion =>
          this.obtenerProyectoPorId(inscripcion.idProyecto)
        );
        return rxjsForkJoin(projectObservables);
      })
    );
  }
}
