import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TutorService } from '../../core/services/tutor.service';
import { Tutor } from '../../core/models/tutor.model';
import { AuthService } from '../../core/auth/auth';
import { ModalConfirmacionComponent } from '../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { TutorFormModalComponent } from '../../components/tutores/tutor-form-modal.component';
import { RouterLink } from '@angular/router'; // Importado

@Component({
  selector: 'app-tutores-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    RouterLink, // Añadido
  ],
  templateUrl: './tutores-list.component.html',
  styleUrls: ['./tutores-list.component.scss'],
})
export class TutoresListComponent implements OnInit {
  private readonly tutorService = inject(TutorService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  tutores: Tutor[] = [];
  displayedColumns: string[] = [
    'dni',
    'nombreCompleto',
    'telefono',
    'email',
    'acciones',
  ];

  canManage = false; // ADMIN y EMPLEADO

  ngOnInit(): void {
    const roles = this.authService.getRoles(); // Usar el nuevo método
    this.canManage = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO');

    this.loadTutores();
  }

  loadTutores(): void {
    this.tutorService.obtenerTodosTutores().subscribe({
      next: (data) => {
        this.tutores = data.map(tutor => ({
          ...tutor,
          nombreCompleto: `${tutor.nombre} ${tutor.apellidos}`
        }));
      },
      error: (err: any) => {
        console.error('Error al cargar tutores:', err);
      },
    });
  }

  openTutorFormModal(tutorToEdit?: Tutor): void {
    const dialogRef = this.dialog.open(TutorFormModalComponent, {
      width: '800px',
      disableClose: true,
      data: tutorToEdit ? { ...tutorToEdit } : null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const operation = tutorToEdit
          ? this.tutorService.actualizarTutor(tutorToEdit.idTutor, result)
          : this.tutorService.crearTutor(result);

        operation.subscribe({
          next: () => {
            this.loadTutores();
          },
          error: (err: any) => {
            console.error('Error al guardar tutor:', err);
          },
        });
      }
    });
  }

  deleteTutor(idTutor: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Tutor',
        mensaje: '¿Estás seguro de que deseas eliminar este tutor? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.tutorService.eliminarTutor(idTutor).subscribe({
          next: () => {
            this.loadTutores();
          },
          error: (err: any) => {
            console.error('Error al eliminar tutor:', err);
          },
        });
      }
    });
  }
}
