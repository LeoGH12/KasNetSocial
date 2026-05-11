import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { FichajeService } from '../../core/services/fichaje.service';
import { SesionFichajeService } from '../../core/services/sesion-fichaje.service';
import { AuthService } from '../../core/auth/auth';
import { Fichaje } from '../../core/models/fichaje.model';
import { ModalConfirmacionComponent } from '../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { ObservacionModalComponent } from '../../components/fichajes/observacion-modal.component';

@Component({
  selector: 'app-fichajes-history',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './fichajes-history.component.html',
  styleUrls: ['./fichajes-history.component.scss']
})
export class FichajesHistoryComponent implements OnInit, OnDestroy {
  private readonly fichajeService = inject(FichajeService);
  private readonly sesionFichaje = inject(SesionFichajeService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  dataSource: Fichaje[] = [];
  displayedColumns: string[] = ['fecha', 'horaEntrada', 'horaSalida', 'observaciones', 'acciones'];
  esAdmin = false;
  puedeFichar = false;

  fichajeAbierto: Fichaje | null = null;
  cronometro = '00:00:00';
  cargandoAccion = false;

  private subs: Subscription[] = [];

  ngOnInit(): void {
    const roles = this.authService.getRoles();
    this.esAdmin = roles.includes('ROLE_ADMIN');
    this.puedeFichar = !this.esAdmin && this.authService.obtenerIdEmpleado() != null;
    if (this.esAdmin) {
      this.displayedColumns = ['empleado', ...this.displayedColumns];
    }

    this.subs.push(
      this.sesionFichaje.fichajeAbierto$.subscribe((f) => (this.fichajeAbierto = f)),
      this.sesionFichaje.cronometro$.subscribe((c) => (this.cronometro = c)),
    );

    this.cargarFichajes();
  }

  ngOnDestroy(): void {
    this.subs.forEach((s) => s.unsubscribe());
  }

  fichar(): void {
    if (this.cargandoAccion) return;
    this.cargandoAccion = true;

    if (this.fichajeAbierto) {
      const idFichaje = this.fichajeAbierto.idFichaje;
      this.dialog
        .open(ObservacionModalComponent, {
          width: '500px',
          data: {
            titulo: 'Cerrar fichaje',
            observaciones: this.fichajeAbierto.observaciones ?? '',
            textoConfirmar: 'Cerrar fichaje',
          },
        })
        .afterClosed()
        .subscribe((observaciones: string | undefined) => {
          if (observaciones === undefined) {
            this.cargandoAccion = false;
            return;
          }
          this.sesionFichaje.cerrarFichaje(idFichaje, observaciones).subscribe({
            next: () => {
              this.cargandoAccion = false;
              this.cargarFichajes();
            },
            error: (err) => {
              console.error('Error al cerrar el fichaje', err);
              this.cargandoAccion = false;
            },
          });
        });
    } else {
      this.sesionFichaje.iniciarFichaje().subscribe({
        next: () => {
          this.cargandoAccion = false;
          this.cargarFichajes();
        },
        error: (err) => {
          console.error('Error al iniciar el fichaje', err);
          this.cargandoAccion = false;
        },
      });
    }
  }

  editarObservacion(fichaje: Fichaje): void {
    this.dialog
      .open(ObservacionModalComponent, {
        width: '500px',
        data: {
          titulo: 'Editar observaciones',
          observaciones: fichaje.observaciones ?? '',
          textoConfirmar: 'Guardar',
        },
      })
      .afterClosed()
      .subscribe((observaciones: string | undefined) => {
        if (observaciones === undefined) return;
        this.fichajeService.actualizarObservacion(fichaje.idFichaje, observaciones).subscribe({
          next: () => this.cargarFichajes(),
          error: (err) => console.error('Error al actualizar observaciones', err),
        });
      });
  }

  eliminarFichaje(idFichaje: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Fichaje',
        mensaje: '¿Estás seguro de que deseas eliminar este fichaje? Esta acción no se puede deshacer.',
        esPeligroso: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((confirmado) => {
      if (!confirmado) return;
      this.fichajeService.deleteFichaje(idFichaje).subscribe(() => {
        this.dataSource = this.dataSource.filter((f) => f.idFichaje !== idFichaje);
      });
    });
  }

  private cargarFichajes(): void {
    this.fichajeService.getFichajes().subscribe((data) => {
      this.dataSource = data;
    });
  }
}