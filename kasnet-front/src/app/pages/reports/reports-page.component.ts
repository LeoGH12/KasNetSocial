import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { DemographicReportComponent } from '../../components/reports/demographic-report/demographic-report.component';
import { ProjectImpactReportComponent } from '../../components/reports/project-impact-report/project-impact-report.component';
import { HoursAuditReportComponent } from '../../components/reports/hours-audit-report/hours-audit-report.component';
import { WorkloadReportComponent } from '../../components/reports/workload-report/workload-report.component';
import { FamilyMapReportComponent } from '../../components/reports/family-map-report/family-map-report.component';
import { BajasReportComponent } from '../../components/reports/bajas-report/bajas-report.component'; // Importado

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    DemographicReportComponent,
    ProjectImpactReportComponent,
    HoursAuditReportComponent,
    WorkloadReportComponent,
    FamilyMapReportComponent,
    BajasReportComponent, // Añadido
  ],
  templateUrl: './reports-page.component.html',
  styleUrls: ['./reports-page.component.scss'],
})
export class ReportsPageComponent {
}
