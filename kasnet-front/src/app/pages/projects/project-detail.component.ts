import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProyectoService } from '../../core/services/proyecto.service';
import { Proyecto } from '../../core/models/proyecto.model';
import { AuthService } from '../../core/auth/auth';
import { ProjectTeamComponent } from '../../components/projects/project-team/project-team.component';
import { ProjectParticipantsComponent } from '../../components/projects/project-participants/project-participants.component'; // Importamos el componente
import { ProjectFormModalComponent } from '../../components/projects/project-form-modal.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    NgClass,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatCardModule,
    MatDialogModule,
    ProjectTeamComponent,
    ProjectParticipantsComponent,
  ],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss'],
})
export class ProjectDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly proyectoService = inject(ProyectoService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  projectId!: number;
  project: Proyecto | null = null;
  isLoading = true;

  canEditProject = false; // ADMIN y EMPLEADO
  canManageParticipants = false; // Todos los roles

  ngOnInit(): void {
    const roles = this.authService.getRoles(); // Usar el nuevo método
    this.canEditProject = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO');
    this.canManageParticipants = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO') || roles.includes('ROLE_VOLUNTARIO');

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.projectId = +id;
        this.loadProjectDetails();
      } else {
        this.router.navigate(['/projects']); // Redirigir si no hay ID
      }
    });
  }

  loadProjectDetails(): void {
    this.isLoading = true;
    this.proyectoService.obtenerProyectoPorId(this.projectId).subscribe({
      next: (data) => {
        this.project = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar detalles del proyecto:', err);
        this.isLoading = false;
        this.router.navigate(['/projects']);
      },
    });
  }

  editProject(): void {
    if (!this.project) return;

    const dialogRef = this.dialog.open(ProjectFormModalComponent, {
      width: '800px',
      disableClose: true,
      data: { ...this.project },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.proyectoService.actualizarProyecto(this.project!.idProyecto, result).subscribe({
          next: () => {
            this.loadProjectDetails();
          },
          error: (err) => {
            console.error('Error al actualizar proyecto:', err);
          },
        });
      }
    });
  }
}
