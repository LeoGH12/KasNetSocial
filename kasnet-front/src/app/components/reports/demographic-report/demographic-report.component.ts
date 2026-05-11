import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Importamos MatDialog
import { ReporteService } from '../../../core/services/reporte.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { ReportResultModalComponent } from '../../shared/report-result-modal/report-result-modal.component'; // Importamos el modal

@Component({
  selector: 'app-demographic-report',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule, // Añadido
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './demographic-report.component.html',
  styleUrls: ['./demographic-report.component.scss'],
})
export class DemographicReportComponent {
  private readonly reporteService = inject(ReporteService);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  isLoading = false;
  dateForm: FormGroup;

  constructor() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(endDate.getMonth() - 1);

    this.dateForm = this.fb.group({
      start: [startDate],
      end: [endDate],
    });
  }

  generateReport(): void {
    this.isLoading = true;
    this.reporteService.obtenerEstadisticasDemograficas().subscribe({
      next: (data) => {
        this.isLoading = false;
        this.openResultModal(data);
      },
      error: (err) => {
        console.error('Error al cargar estadísticas demográficas:', err);
        this.isLoading = false;
      },
    });
  }

  openResultModal(stats: any): void {
    this.dialog.open(ReportResultModalComponent, {
      width: '600px',
      data: {
        title: 'Informe Demográfico',
        stats: stats,
        printFn: () => this.print(),
        exportFn: (formato: 'pdf' | 'excel' | 'word') => this.export(formato),
      }
    });
  }

  private export(formato: 'pdf' | 'excel' | 'word'): void {
    this.reporteService.exportarReporteDemografico(formato);
  }

  private print(): void {
    this.reporteService.obtenerPdfReporteDemografico().subscribe(blob => {
      const fileURL = URL.createObjectURL(blob);
      const printWindow = window.open(fileURL);
      printWindow?.addEventListener('load', () => {
        printWindow.print();
      });
    });
  }
}
