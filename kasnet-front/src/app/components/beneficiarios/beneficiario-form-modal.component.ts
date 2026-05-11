import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Beneficiario } from '../../core/models/beneficiario.model';
import { TutorService } from '../../core/services/tutor.service';
import { Tutor } from '../../core/models/tutor.model';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-beneficiario-form-modal',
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
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './beneficiario-form-modal.component.html',
  styleUrls: ['./beneficiario-form-modal.component.scss'],
})
export class BeneficiarioFormModalComponent implements OnInit {
  beneficiarioForm!: FormGroup;
  isEditing = false;
  tutores: Tutor[] = [];

  private fb = inject(FormBuilder);
  private tutorService = inject(TutorService);

  constructor(
    public dialogRef: MatDialogRef<BeneficiarioFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Beneficiario | null,
  ) {}

  ngOnInit(): void {
    this.isEditing = !!this.data;

    this.beneficiarioForm = this.fb.group({
      idTutor: [this.data?.idTutor || null],
      dni: [this.data?.dni || ''],
      nombre: [this.data?.nombre || '', Validators.required],
      apellidos: [this.data?.apellidos || '', Validators.required],
      fechaNacimiento: [this.data?.fechaNacimiento ? new Date(this.data.fechaNacimiento) : null, Validators.required],
      telefono: [this.data?.telefono || ''],
      email: [this.data?.email || '', Validators.email],
      direccion: [this.data?.direccion || ''],
      situacionLaboral: [this.data?.situacionLaboral || 'OTRO'],
      estado: [this.data?.estado || 'ACTIVO', Validators.required],
      fechaBaja: [this.data?.fechaBaja ? new Date(this.data.fechaBaja) : null],
      motivoBaja: [this.data?.motivoBaja || ''],
    });

    this.loadTutores();
  }

  loadTutores(): void {
    this.tutorService.obtenerTodosTutores().subscribe({
      next: (data) => {
        this.tutores = data;
      },
      error: (err) => {
        console.error('Error al cargar tutores:', err);
      },
    });
  }

  save(): void {
    if (this.beneficiarioForm.invalid) {
      this.beneficiarioForm.markAllAsTouched();
      return;
    }
    const valor = this.beneficiarioForm.value;
    this.dialogRef.close({
      ...valor,
      fechaNacimiento: this.formatearFecha(valor.fechaNacimiento),
      fechaBaja: this.formatearFecha(valor.fechaBaja),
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
