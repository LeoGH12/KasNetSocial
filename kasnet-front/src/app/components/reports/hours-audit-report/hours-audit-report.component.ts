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

@Component({
  selector: 'app-hours-audit-report',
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
  templateUrl: './hours-audit-report.component.html',
  styleUrls: ['./hours-audit-report.component.scss'],
})
export class HoursAuditReportComponent implements OnInit {
  private readonly reporteService = inject(ReporteService);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  isLoading = false;
  filterForm: FormGroup;
  months: { value: number; viewValue: string }[] = [];
  years: number[] = [];

  constructor() {
    this.filterForm = this.fb.group({
      month: [new Date().getMonth() + 1, Validators.required],
      year: [new Date().getFullYear(), Validators.required],
    });
  }

  ngOnInit(): void {
    this.populateDateFilters();
  }

  populateDateFilters(): void {
    this.months = [
      { value: 1, viewValue: 'Enero' }, { value: 2, viewValue: 'Febrero' },
      { value: 3, viewValue: 'Marzo' }, { value: 4, viewValue: 'Abril' },
      { value: 5, viewValue: 'Mayo' }, { value: 6, viewValue: 'Junio' },
      { value: 7, viewValue: 'Julio' }, { value: 8, viewValue: 'Agosto' },
      { value: 9, viewValue: 'Septiembre' }, { value: 10, viewValue: 'Octubre' },
      { value: 11, viewValue: 'Noviembre' }, { value: 12, viewValue: 'Diciembre' },
    ];

    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 5; i++) {
      this.years.push(currentYear - i);
    }
  }

  generateReport(): void {
    if (this.filterForm.invalid) {
      return;
    }
    this.isLoading = true;
    const { year, month } = this.filterForm.value;

    this.reporteService.obtenerEstadisticasHoras(year, month).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.openResultModal(data);
      },
      error: (err) => {
        console.error('Error al cargar estadísticas de horas:', err);
        this.isLoading = false;
      },
    });
  }

  openResultModal(stats: any): void {
    this.dialog.open(ReportResultModalComponent, {
      width: '600px',
      data: {
        title: `Auditoría de Horas: ${this.months.find(m => m.value === stats.mes)?.viewValue} ${stats.anio}`,
        stats: {
          'Total Horas Asociación': `${stats.totalHorasAsociacion}h`,
          ...stats.horasPorEmpleado,
        },
        printFn: () => this.print(stats.anio, stats.mes),
        exportFn: (formato: 'pdf' | 'excel' | 'word') => this.export(stats.anio, stats.mes, formato),
      }
    });
  }

  private export(anio: number, mes: number, formato: 'pdf' | 'excel' | 'word'): void {
    this.reporteService.exportarReporteHoras(anio, mes, formato);
  }

  private print(anio: number, mes: number): void {
    this.reporteService.obtenerPdfReporteHoras(anio, mes).subscribe(blob => {
      const fileURL = URL.createObjectURL(blob);
      const printWindow = window.open(fileURL);
      printWindow?.addEventListener('load', () => {
        printWindow.print();
      });
    });
  }
}
