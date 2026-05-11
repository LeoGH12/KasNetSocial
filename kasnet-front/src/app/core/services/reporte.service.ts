import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { saveAs } from 'file-saver';

/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Reporte.
 */
@Injectable({
  providedIn: 'root',
})
export class ReporteService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/reportes';

  obtenerEstadisticasDemograficas(): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/demografia/estadisticas`);
  }

  exportarReporteDemografico(formato: 'pdf' | 'excel' | 'word'): void {
    this.http.get(`${this.API_URL}/demografia/exportar?formato=${formato}`, {
      responseType: 'blob'
    }).subscribe(blob => {
      const extension = formato === 'excel' ? 'xlsx' : formato;
      saveAs(blob, `Reporte_Demografico.${extension}`);
    });
  }

  obtenerPdfReporteDemografico(): Observable<Blob> {
    return this.http.get(`${this.API_URL}/demografia/exportar?formato=pdf`, {
      responseType: 'blob'
    });
  }

  obtenerEstadisticasProyecto(idProyecto: number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/proyectos/${idProyecto}/estadisticas`);
  }

  exportarReporteProyecto(idProyecto: number, formato: 'pdf' | 'excel' | 'word'): void {
    this.http.get(`${this.API_URL}/proyectos/${idProyecto}/exportar?formato=${formato}`, {
      responseType: 'blob'
    }).subscribe(blob => {
      const extension = formato === 'excel' ? 'xlsx' : formato;
      saveAs(blob, `Reporte_Proyecto_${idProyecto}.${extension}`);
    });
  }

  obtenerPdfReporteProyecto(idProyecto: number): Observable<Blob> {
    return this.http.get(`${this.API_URL}/proyectos/${idProyecto}/exportar?formato=pdf`, {
      responseType: 'blob'
    });
  }

  obtenerEstadisticasHoras(anio: number, mes: number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/fichajes/${anio}/${mes}/estadisticas`);
  }

  exportarReporteHoras(anio: number, mes: number, formato: 'pdf' | 'excel' | 'word'): void {
    this.http.get(`${this.API_URL}/fichajes/${anio}/${mes}/exportar?formato=${formato}`, {
      responseType: 'blob'
    }).subscribe(blob => {
      const extension = formato === 'excel' ? 'xlsx' : formato;
      saveAs(blob, `Auditoria_Horas_${mes}_${anio}.${extension}`);
    });
  }

  obtenerPdfReporteHoras(anio: number, mes: number): Observable<Blob> {
    return this.http.get(`${this.API_URL}/fichajes/${anio}/${mes}/exportar?formato=pdf`, {
      responseType: 'blob'
    });
  }

  obtenerEstadisticasCarga(fechaInicio: string, fechaFin: string): Observable<any> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<any>(`${this.API_URL}/carga-trabajo/estadisticas`, { params });
  }

  exportarReporteCarga(fechaInicio: string, fechaFin: string, formato: 'pdf' | 'excel' | 'word'): void {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', formato);
    this.http.get(`${this.API_URL}/carga-trabajo/exportar`, { params, responseType: 'blob' })
      .subscribe(blob => {
        const extension = formato === 'excel' ? 'xlsx' : formato;
        saveAs(blob, `Informe_Carga_Personal.${extension}`);
      });
  }

  obtenerPdfReporteCarga(fechaInicio: string, fechaFin: string): Observable<Blob> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', 'pdf');
    return this.http.get(`${this.API_URL}/carga-trabajo/exportar`, { params, responseType: 'blob' });
  }

  obtenerEstadisticasFamilias(fechaInicio: string, fechaFin: string): Observable<any> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<any>(`${this.API_URL}/familias/estadisticas`, { params });
  }

  exportarReporteFamilias(fechaInicio: string, fechaFin: string, formato: 'pdf' | 'excel' | 'word'): void {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', formato);
    this.http.get(`${this.API_URL}/familias/exportar`, { params, responseType: 'blob' })
      .subscribe(blob => {
        const extension = formato === 'excel' ? 'xlsx' : formato;
        saveAs(blob, `Mapa_Familias.${extension}`);
      });
  }

  obtenerPdfReporteFamilias(fechaInicio: string, fechaFin: string): Observable<Blob> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', 'pdf');
    return this.http.get(`${this.API_URL}/familias/exportar`, { params, responseType: 'blob' });
  }

  obtenerEstadisticasBajas(fechaInicio: string, fechaFin: string): Observable<any> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<any>(`${this.API_URL}/bajas/estadisticas`, { params });
  }

  exportarReporteBajas(fechaInicio: string, fechaFin: string, formato: 'pdf' | 'excel' | 'word'): void {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', formato);
    this.http.get(`${this.API_URL}/bajas/exportar`, { params, responseType: 'blob' })
      .subscribe(blob => {
        const extension = formato === 'excel' ? 'xlsx' : formato;
        saveAs(blob, `Informe_Bajas.${extension}`);
      });
  }

  obtenerPdfReporteBajas(fechaInicio: string, fechaFin: string): Observable<Blob> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('formato', 'pdf');
    return this.http.get(`${this.API_URL}/bajas/exportar`, { params, responseType: 'blob' });
  }
}
