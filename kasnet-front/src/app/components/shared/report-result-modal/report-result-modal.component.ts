import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

export interface ReportResultData {
  title: string;
  stats: any;
  printFn: () => void;
  exportFn: (formato: 'pdf' | 'excel' | 'word') => void;
}

interface ProcessedStat {
  label: string;
  value: any;
  isHeader?: boolean;
}

@Component({
  selector: 'app-report-result-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './report-result-modal.component.html',
  styleUrls: ['./report-result-modal.component.scss'],
})
export class ReportResultModalComponent implements OnInit {
  processedStats: ProcessedStat[] = [];

  constructor(
    public dialogRef: MatDialogRef<ReportResultModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ReportResultData,
  ) { }

  ngOnInit(): void {
    this.processStats();
  }

  private processStats(): void {
    if (!this.data.stats) return;

    for (const key in this.data.stats) {
      const isSection = key.startsWith('---') && key.endsWith('---');
      if (key === 'situacionLaboral' && typeof this.data.stats[key] === 'object') {
        this.processedStats.push({ label: 'Situación Laboral', value: '', isHeader: true });
        for (const subKey in this.data.stats[key]) {
          this.processedStats.push({ label: subKey, value: this.data.stats[key][subKey] });
        }
      } else if (isSection) {
        const label = key.replace(/^---\s*/, '').replace(/\s*---$/, '').trim();
        this.processedStats.push({ label, value: '', isHeader: true });
      } else {
        this.processedStats.push({ label: this.formatLabel(key), value: this.data.stats[key] });
      }
    }
  }

  private formatLabel(key: string): string {
    const result = key.replace(/([A-Z])/g, ' $1');
    return result.charAt(0).toUpperCase() + result.slice(1);
  }
}
