import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ReporteService } from '../../../core/services/reporte.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { ReportResultModalComponent } from '../../shared/report-result-modal/report-result-modal.component';

@Component({
  selector: 'app-workload-report',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './workload-report.component.html',
  styleUrls: ['./workload-report.component.scss'],
})
export class WorkloadReportComponent {
  private readonly reporteService = inject(ReporteService);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  isLoading = false;
  dateForm: FormGroup;

  constructor() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setFullYear(endDate.getFullYear() - 1); // Por defecto, el último año

    this.dateForm = this.fb.group({
      start: [startDate],
      end: [endDate],
    });
  }

  generateReport(): void {
    if (this.dateForm.invalid) {
      return;
    }
    this.isLoading = true;
    const { start, end } = this.dateForm.value;
    const fechaInicio = start.toISOString().split('T')[0];
    const fechaFin = end.toISOString().split('T')[0];

    this.reporteService.obtenerEstadisticasCarga(fechaInicio, fechaFin).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.openResultModal(data);
      },
      error: (err) => {
        console.error('Error al cargar estadísticas de carga de trabajo:', err);
        this.isLoading = false;
      },
    });
  }

  openResultModal(stats: any): void {
    this.dialog.open(ReportResultModalComponent, {
      width: '800px', // Más ancho para este informe
      data: {
        title: 'Informe de Carga de Trabajo',
        stats: {
          'Total Personal Asignado': stats.totalPersonalAsignado,
          ...this.formatStats(stats.proyectosPorEmpleado, 'Proyectos por Empleado'),
          ...this.formatStats(stats.beneficiariosPorEmpleado, 'Beneficiarios por Empleado'),
        },
        printFn: () => this.print(),
        exportFn: (formato: 'pdf' | 'excel' | 'word') => this.export(formato),
      }
    });
  }

  private formatStats(statsObject: any, header: string): any {
    const formatted: any = { [header]: '' }; // Clave para el encabezado
    for (const key in statsObject) {
      formatted[key] = statsObject[key];
    }
    return formatted;
  }

  private export(formato: 'pdf' | 'excel' | 'word'): void {
    const { start, end } = this.dateForm.value;
    const fechaInicio = start.toISOString().split('T')[0];
    const fechaFin = end.toISOString().split('T')[0];
    this.reporteService.exportarReporteCarga(fechaInicio, fechaFin, formato);
  }

  private print(): void {
    const { start, end } = this.dateForm.value;
    const fechaInicio = start.toISOString().split('T')[0];
    const fechaFin = end.toISOString().split('T')[0];
    this.reporteService.obtenerPdfReporteCarga(fechaInicio, fechaFin).subscribe(blob => {
      const fileURL = URL.createObjectURL(blob);
      const printWindow = window.open(fileURL);
      printWindow?.addEventListener('load', () => {
        printWindow.print();
      });
    });
  }
}
