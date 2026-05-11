import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProyectoService } from '../../../core/services/proyecto.service';
import { ProyectoEmpleado } from '../../../core/models/proyecto-empleado.model';
import { AuthService } from '../../../core/auth/auth';
import { ModalConfirmacionComponent } from '../../shared/modal-confirmacion/modal-confirmacion.component';
import { EmpleadoService } from '../../../core/services/empleado.service';
import { Empleado } from '../../../core/models/empleado.model';
import { SelectEmployeeModalComponent } from './select-employee-modal/select-employee-modal.component';

@Component({
  selector: 'app-project-team',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './project-team.component.html',
  styleUrls: ['./project-team.component.scss'],
})
export class ProjectTeamComponent implements OnInit {
  @Input() projectId!: number;

  private readonly proyectoService = inject(ProyectoService);
  private readonly empleadoService = inject(EmpleadoService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  teamMembers: ProyectoEmpleado[] = [];
  displayedColumns: string[] = ['nombreEmpleado', 'rolProyecto'];

  canManageTeam = false;

  ngOnInit(): void {
    const roles = this.authService.getRoles(); // Usar el nuevo método
    this.canManageTeam = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO');

    if (this.canManageTeam) {
      this.displayedColumns.push('acciones');
    }

    this.loadTeamMembers();
  }

  loadTeamMembers(): void {
    if (this.projectId) {
      this.proyectoService.obtenerEquipoDeProyecto(this.projectId).subscribe({
        next: (data) => {
          this.empleadoService.obtenerTodosEmpleados().subscribe(empleados => {
            this.teamMembers = data.map(assignment => {
              const empleado = empleados.find(emp => emp.idEmpleado === assignment.idEmpleado);
              return {
                ...assignment,
                nombreEmpleado: empleado ? `${empleado.nombre} ${empleado.apellidos}` : 'Desconocido'
              };
            });
          });
        },
        error: (err) => {
          console.error('Error al cargar el equipo del proyecto:', err);
        },
      });
    }
  }

  addTeamMember(): void {
    const dialogRef = this.dialog.open(SelectEmployeeModalComponent, {
      width: '600px',
      disableClose: true,
      data: { projectId: this.projectId, currentTeam: this.teamMembers },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const newAssignment = {
          idProyecto: this.projectId,
          idEmpleado: result.idEmpleado,
          rolProyecto: result.rolProyecto,
        };

        this.proyectoService.asignarEmpleadoAProyecto(newAssignment).subscribe({
          next: () => {
            this.loadTeamMembers();
          },
          error: (err) => {
            console.error('Error al asignar empleado:', err);
          },
        });
      }
    });
  }

  removeTeamMember(idAsignacion: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Miembro del Equipo',
        mensaje: '¿Estás seguro de que deseas eliminar a este empleado del proyecto? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.proyectoService.eliminarAsignacionEmpleado(idAsignacion).subscribe({
          next: () => {
            this.loadTeamMembers();
          },
          error: (err) => {
            console.error('Error al eliminar asignación:', err);
          },
        });
      }
    });
  }
}
