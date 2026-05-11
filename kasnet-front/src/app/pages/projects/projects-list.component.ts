import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProyectoService } from '../../core/services/proyecto.service';
import { Proyecto } from '../../core/models/proyecto.model';
import { AuthService } from '../../core/auth/auth';
import { ModalConfirmacionComponent } from '../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { RouterLink } from '@angular/router';
import { ProjectFormModalComponent } from '../../components/projects/project-form-modal.component'; // Importamos el modal

@Component({
  selector: 'app-projects-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    DatePipe,
    NgClass,
    MatDialogModule,
    RouterLink,
  ],
  templateUrl: './projects-list.component.html',
  styleUrls: ['./projects-list.component.scss'],
})
export class ProjectsListComponent implements OnInit {
  private readonly proyectoService = inject(ProyectoService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  projects: Proyecto[] = [];
  displayedColumns: string[] = [
    'nombre',
    'fechaInicio',
    'fechaFin',
    'estado',
    'acciones',
  ];

  canCreateEditDelete = false; // Para ADMIN y EMPLEADO
  canViewDetails = false; // Para todos

  ngOnInit(): void {
    const roles = this.authService.getRoles(); // Usar el nuevo método
    this.canCreateEditDelete = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO');
    this.canViewDetails = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO') || roles.includes('ROLE_VOLUNTARIO');

    this.loadProjects();
  }

  loadProjects(): void {
    this.proyectoService.obtenerTodosProyectos().subscribe({
      next: (data) => {
        this.projects = data;
      },
      error: (err) => {
        console.error('Error al cargar proyectos:', err);
      },
    });
  }

  openProjectFormModal(projectToEdit?: Proyecto): void {
    const dialogRef = this.dialog.open(ProjectFormModalComponent, {
      width: '800px',
      disableClose: true,
      data: projectToEdit ? { ...projectToEdit } : null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const operation = projectToEdit
          ? this.proyectoService.actualizarProyecto(projectToEdit.idProyecto, result)
          : this.proyectoService.crearProyecto(result);

        operation.subscribe({
          next: () => {
            this.loadProjects();
          },
          error: (err) => {
            console.error('Error al guardar proyecto:', err);
          },
        });
      }
    });
  }

  deleteProject(idProyecto: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Proyecto',
        mensaje: '¿Estás seguro de que deseas eliminar este proyecto? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.proyectoService.eliminarProyecto(idProyecto).subscribe({
          next: () => {
            this.loadProjects(); // Recargar la tabla tras eliminar
          },
          error: (err) => {
            console.error('Error al eliminar proyecto:', err);
          },
        });
      }
    });
  }
}
