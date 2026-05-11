import { Component, inject } from '@angular/core';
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
  selector: 'app-family-map-report',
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
  templateUrl: './family-map-report.component.html',
  styleUrls: ['./family-map-report.component.scss'],
})
export class FamilyMapReportComponent {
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

    this.reporteService.obtenerEstadisticasFamilias(fechaInicio, fechaFin).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.openResultModal(data);
      },
      error: (err) => {
        console.error('Error al cargar estadísticas de familias:', err);
        this.isLoading = false;
      },
    });
  }

  openResultModal(stats: any): void {
    const processedStats: { [key: string]: any } = {
      'Total Familias Atendidas': stats.totalFamilias,
      'Total Menores Vinculados': stats.totalMenoresAtendidos,
    };

    if (stats.menoresPorFamilia) {
      processedStats['--- Cabezas de Familia ---'] = '';
      let index = 1;
      for (const tutor in stats.menoresPorFamilia) {
        const numMenores = stats.menoresPorFamilia[tutor].length;
        processedStats[`Familia ${index}`] = `${tutor} (${numMenores} menor${numMenores !== 1 ? 'es' : ''})`;
        index++;
      }
    }

    this.dialog.open(ReportResultModalComponent, {
      width: '600px',
      data: {
        title: 'Mapa Familiar',
        stats: processedStats,
        printFn: () => this.print(),
        exportFn: (formato: 'pdf' | 'excel' | 'word') => this.export(formato),
      }
    });
  }

  private export(formato: 'pdf' | 'excel' | 'word'): void {
    const { start, end } = this.dateForm.value;
    const fechaInicio = start.toISOString().split('T')[0];
    const fechaFin = end.toISOString().split('T')[0];
    this.reporteService.exportarReporteFamilias(fechaInicio, fechaFin, formato);
  }

  private print(): void {
    const { start, end } = this.dateForm.value;
    const fechaInicio = start.toISOString().split('T')[0];
    const fechaFin = end.toISOString().split('T')[0];
    this.reporteService.obtenerPdfReporteFamilias(fechaInicio, fechaFin).subscribe(blob => {
      const fileURL = URL.createObjectURL(blob);
      const printWindow = window.open(fileURL);
      printWindow?.addEventListener('load', () => {
        printWindow.print();
      });
    });
  }
}
