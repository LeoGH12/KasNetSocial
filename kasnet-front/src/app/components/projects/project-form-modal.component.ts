import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Proyecto } from '../../core/models/proyecto.model';
import { MatDatepickerModule } from '@angular/material/datepicker'; // Importado
import { MatNativeDateModule } from '@angular/material/core'; // Importado

@Component({
  selector: 'app-project-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatDatepickerModule, // Añadido
    MatNativeDateModule, // Añadido
  ],
  templateUrl: './project-form-modal.component.html',
  styleUrls: ['./project-form-modal.component.scss'],
})
export class ProjectFormModalComponent implements OnInit {
  projectForm!: FormGroup;
  isEditing = false;

  private fb = inject(FormBuilder);

  constructor(
    public dialogRef: MatDialogRef<ProjectFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Proyecto | null,
  ) {}

  ngOnInit(): void {
    this.isEditing = !!this.data;

    this.projectForm = this.fb.group({
      nombre: [this.data?.nombre || '', Validators.required],
      descripcion: [this.data?.descripcion || ''],
      fechaInicio: [this.data?.fechaInicio ? new Date(this.data.fechaInicio) : null, Validators.required],
      fechaFin: [this.data?.fechaFin ? new Date(this.data.fechaFin) : null],
      estado: [this.data?.estado || 'ACTIVO', Validators.required],
    });
  }

  save(): void {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }
    const valor = this.projectForm.value;
    this.dialogRef.close({
      ...valor,
      fechaInicio: this.formatearFecha(valor.fechaInicio),
      fechaFin: this.formatearFecha(valor.fechaFin),
    });
  }

  private formatearFecha(fecha: Date | null): string | null {
    if (!fecha) return null;
    const d = fecha instanceof Date ? fecha : new Date(fecha);
    const anio = d.getFullYear();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
  }
}
