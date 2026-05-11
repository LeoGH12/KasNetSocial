import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ReporteService } from '../../../core/services/reporte.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReportResultModalComponent } from '../../shared/report-result-modal/report-result-modal.component';
import { ProyectoService } from '../../../core/services/proyecto.service';
import { Proyecto } from '../../../core/models/proyecto.model';

@Component({
  selector: 'app-project-impact-report',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  templateUrl: './project-impact-report.component.html',
  styleUrls: ['./project-impact-report.component.scss'],
})
export class ProjectImpactReportComponent implements OnInit {
  private readonly reporteService = inject(ReporteService);
  private readonly proyectoService = inject(ProyectoService);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  isLoading = false;
  filterForm: FormGroup;
  projects: Proyecto[] = [];

  constructor() {
    this.filterForm = this.fb.group({
      projectId: [null, Validators.required],
    });
  }

  ngOnInit(): void {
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

  generateReport(): void {
    const projectId = this.filterForm.value.projectId;
    if (!projectId) {
      this.filterForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;

    this.reporteService.obtenerEstadisticasProyecto(projectId).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.openResultModal(data);
      },
      error: (err) => {
        console.error('Error al cargar estadísticas del proyecto:', err);
        this.isLoading = false;
      },
    });
  }

  openResultModal(stats: any): void {
    this.dialog.open(ReportResultModalComponent, {
      width: '600px',
      data: {
        title: `Informe de Impacto: ${stats.nombreProyecto}`,
        stats: {
          'Total Inscritos': stats.totalInscritos,
          'En Curso': stats.enCurso,
          'Finalizados': stats.finalizados,
          'Abandonos': stats.abandonos,
          'Tasa de Éxito (%)': stats.porcentajeExito,
          'Tasa de Abandono (%)': stats.porcentajeAbandono,
        },
        printFn: () => this.print(stats.idProyecto),
        exportFn: (formato: 'pdf' | 'excel' | 'word') => this.export(stats.idProyecto, formato),
      }
    });
  }

  private export(idProyecto: number, formato: 'pdf' | 'excel' | 'word'): void {
    this.reporteService.exportarReporteProyecto(idProyecto, formato);
  }

  private print(idProyecto: number): void {
    this.reporteService.obtenerPdfReporteProyecto(idProyecto).subscribe(blob => {
      const fileURL = URL.createObjectURL(blob);
      const printWindow = window.open(fileURL);
      printWindow?.addEventListener('load', () => {
        printWindow.print();
      });
    });
  }
}
