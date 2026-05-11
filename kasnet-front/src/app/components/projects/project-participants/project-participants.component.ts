import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProyectoService } from '../../../core/services/proyecto.service';
import { ProyectoBeneficiario } from '../../../core/models/proyecto-beneficiario.model';
import { AuthService } from '../../../core/auth/auth';
import { ModalConfirmacionComponent } from '../../shared/modal-confirmacion/modal-confirmacion.component';
import { BeneficiarioService } from '../../../core/services/beneficiario.service';
import { Beneficiario } from '../../../core/models/beneficiario.model';
import { SelectBeneficiaryModalComponent } from './select-beneficiary-modal/select-beneficiary-modal.component'; // Importamos el modal
import { ProgresoMediacionModalComponent } from './progreso-mediacion-modal/progreso-mediacion-modal.component';

@Component({
  selector: 'app-project-participants',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    DatePipe,
  ],
  templateUrl: './project-participants.component.html',
  styleUrls: ['./project-participants.component.scss'],
})
export class ProjectParticipantsComponent implements OnInit {
  @Input() projectId!: number;
  @Input() canManage!: boolean; // Determina si el usuario puede añadir/eliminar

  private readonly proyectoService = inject(ProyectoService);
  private readonly beneficiarioService = inject(BeneficiarioService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  participants: ProyectoBeneficiario[] = [];
  displayedColumns: string[] = ['nombreBeneficiario', 'fechaInscripcion', 'estadoInscripcion', 'acciones'];
  canEdit = false;

  ngOnInit(): void {
    const roles = this.authService.getRoles();
    this.canEdit = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO') || roles.includes('ROLE_VOLUNTARIO');
    this.loadParticipants();
  }

  loadParticipants(): void {
    if (this.projectId) {
      this.proyectoService.obtenerParticipantesDeProyecto(this.projectId).subscribe({
        next: (data) => {
          this.beneficiarioService.obtenerTodosBeneficiarios().subscribe(beneficiarios => {
            this.participants = data.map(inscription => {
              const beneficiario = beneficiarios.find(ben => ben.idBeneficiario === inscription.idBeneficiario);
              return {
                ...inscription,
                nombreBeneficiario: beneficiario ? `${beneficiario.nombre} ${beneficiario.apellidos}` : 'Desconocido'
              };
            });
          });
        },
        error: (err) => {
          console.error('Error al cargar participantes del proyecto:', err);
        },
      });
    }
  }

  addParticipant(): void {
    const dialogRef = this.dialog.open(SelectBeneficiaryModalComponent, {
      width: '600px',
      disableClose: true,
      data: { projectId: this.projectId, currentParticipants: this.participants },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const newInscription = {
          idProyecto: this.projectId,
          idBeneficiario: result.idBeneficiario,
          estadoInscripcion: result.estadoInscripcion,
          progresoMediacion: result.progresoMediacion,
        };

        this.proyectoService.inscribirBeneficiarioEnProyecto(newInscription).subscribe({
          next: () => {
            this.loadParticipants(); // Recargar la tabla tras añadir
          },
          error: (err) => {
            console.error('Error al inscribir beneficiario:', err);
          },
        });
      }
    });
  }

  removeParticipant(idInscripcion: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Participante',
        mensaje: '¿Estás seguro de que deseas eliminar a este beneficiario del proyecto? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.proyectoService.eliminarInscripcionBeneficiario(idInscripcion).subscribe({
          next: () => {
            this.loadParticipants(); // Recargar la tabla tras eliminar
          },
          error: (err) => {
            console.error('Error al eliminar inscripción:', err);
          },
        });
      }
    });
  }

  openProgreso(participant: ProyectoBeneficiario): void {
    const dialogRef = this.dialog.open(ProgresoMediacionModalComponent, {
      width: '560px',
      disableClose: false,
      data: {
        idInscripcion: participant.idInscripcion,
        nombreBeneficiario: participant.nombreBeneficiario || 'Beneficiario',
        progresoMediacion: participant.progresoMediacion,
        canEdit: this.canEdit,
      },
    });

    dialogRef.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadParticipants();
      }
    });
  }
}
