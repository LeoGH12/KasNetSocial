import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ProyectoService } from '../../../../core/services/proyecto.service';

export interface ProgresoMediacionModalData {
  idInscripcion: number;
  nombreBeneficiario: string;
  progresoMediacion: string | null | undefined;
  canEdit: boolean;
}

@Component({
  selector: 'app-progreso-mediacion-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
  ],
  templateUrl: './progreso-mediacion-modal.component.html',
  styleUrls: ['./progreso-mediacion-modal.component.scss'],
})
export class ProgresoMediacionModalComponent {
  progresoForm: FormGroup;
  isSaving = false;

  constructor(
    public dialogRef: MatDialogRef<ProgresoMediacionModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ProgresoMediacionModalData,
    private fb: FormBuilder,
    private proyectoService: ProyectoService,
  ) {
    this.progresoForm = this.fb.group({
      progresoMediacion: [data.progresoMediacion || ''],
    });
    if (!data.canEdit) {
      this.progresoForm.disable();
    }
  }

  onSave(): void {
    if (this.isSaving || !this.data.canEdit) return;
    this.isSaving = true;
    const progreso = this.progresoForm.get('progresoMediacion')?.value || '';

    this.proyectoService.actualizarProgresoMediacion(this.data.idInscripcion, progreso).subscribe({
      next: () => {
        this.isSaving = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error al guardar progreso:', err);
        this.isSaving = false;
      },
    });
  }
}
