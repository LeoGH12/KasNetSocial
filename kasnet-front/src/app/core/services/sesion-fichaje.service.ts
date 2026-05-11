import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, Subscription, interval, tap } from 'rxjs';
import { Fichaje } from '../models/fichaje.model';
import { FichajeService } from './fichaje.service';
/**
 * Servicio encargado de gestionar las operaciones y el estado para la entidad Sesion-Fichaje.
 */
@Injectable({
  providedIn: 'root',
})
export class SesionFichajeService {
  private readonly fichajeService = inject(FichajeService);

  private readonly fichajeAbiertoSubject = new BehaviorSubject<Fichaje | null>(null);
  private readonly cronometroSubject = new BehaviorSubject<string>('00:00:00');

  readonly fichajeAbierto$: Observable<Fichaje | null> = this.fichajeAbiertoSubject.asObservable();
  readonly cronometro$: Observable<string> = this.cronometroSubject.asObservable();

  private timerSub: Subscription | null = null;
  cargarEstado(): void {
    this.fichajeService.obtenerFichajeAbierto().subscribe((fichaje) => {
      this.aplicarFichajeAbierto(fichaje);
    });
  }

  iniciarFichaje(): Observable<Fichaje> {
    return this.fichajeService.iniciarFichaje().pipe(
      tap((fichaje) => this.aplicarFichajeAbierto(fichaje)),
    );
  }

  cerrarFichaje(idFichaje: number, observaciones?: string): Observable<Fichaje> {
    return this.fichajeService.cerrarFichaje(idFichaje, observaciones).pipe(
      tap(() => this.aplicarFichajeAbierto(null)),
    );
  }
  limpiar(): void {
    this.aplicarFichajeAbierto(null);
  }

  private aplicarFichajeAbierto(fichaje: Fichaje | null): void {
    this.fichajeAbiertoSubject.next(fichaje);
    this.detenerCronometro();
    if (fichaje) {
      this.actualizarCronometro(fichaje);
      this.timerSub = interval(1000).subscribe(() => this.actualizarCronometro(fichaje));
    } else {
      this.cronometroSubject.next('00:00:00');
    }
  }

  private detenerCronometro(): void {
    if (this.timerSub) {
      this.timerSub.unsubscribe();
      this.timerSub = null;
    }
  }

  private actualizarCronometro(fichaje: Fichaje): void {
    const inicio = this.parsearFechaHora(fichaje.fecha, fichaje.horaEntrada);
    if (!inicio) {
      this.cronometroSubject.next('00:00:00');
      return;
    }
    const transcurridoMs = Date.now() - inicio.getTime();
    if (transcurridoMs < 0) {
      this.cronometroSubject.next('00:00:00');
      return;
    }
    const totalSegundos = Math.floor(transcurridoMs / 1000);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;
    this.cronometroSubject.next(`${this.pad(horas)}:${this.pad(minutos)}:${this.pad(segundos)}`);
  }

  private parsearFechaHora(fecha: string, hora: string): Date | null {
    if (!fecha || !hora) return null;
    const fechaPartes = fecha.split('-').map((parte) => Number(parte));
    if (fechaPartes.length !== 3 || fechaPartes.some((n) => Number.isNaN(n))) return null;
    const [anio, mes, dia] = fechaPartes as [number, number, number];
    const horaPartes = hora.split(':').map((parte) => Number(parte));
    if (horaPartes.length < 2 || horaPartes.some((n) => Number.isNaN(n))) return null;
    const h = horaPartes[0];
    const m = horaPartes[1];
    const s = horaPartes[2] ?? 0;
    return new Date(anio, mes - 1, dia, h, m, s);
  }

  private pad(valor: number): string {
    return valor.toString().padStart(2, '0');
  }
}