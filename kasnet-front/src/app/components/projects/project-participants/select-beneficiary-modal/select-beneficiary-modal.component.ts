import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { BeneficiarioService } from '../../../../core/services/beneficiario.service';
import { Beneficiario } from '../../../../core/models/beneficiario.model';
import { ProyectoBeneficiario } from '../../../../core/models/proyecto-beneficiario.model';

export interface SelectBeneficiaryModalData {
  projectId: number;
  currentParticipants: ProyectoBeneficiario[];
}

@Component({
  selector: 'app-select-beneficiary-modal',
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
  ],
  templateUrl: './select-beneficiary-modal.component.html',
  styleUrls: ['./select-beneficiary-modal.component.scss'],
})
export class SelectBeneficiaryModalComponent implements OnInit {
  beneficiaryForm!: FormGroup;
  availableBeneficiaries: Beneficiario[] = [];

  private fb = inject(FormBuilder);
  private beneficiarioService = inject(BeneficiarioService);

  constructor(
    public dialogRef: MatDialogRef<SelectBeneficiaryModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SelectBeneficiaryModalData,
  ) {}

  ngOnInit(): void {
    this.beneficiaryForm = this.fb.group({
      idBeneficiario: ['', Validators.required],
      estadoInscripcion: ['EN_CURSO'], // Valor por defecto
      progresoMediacion: [''],
    });

    this.loadAvailableBeneficiaries();
  }

  loadAvailableBeneficiaries(): void {
    this.beneficiarioService.obtenerTodosBeneficiarios().subscribe({
      next: (beneficiaries) => {
        const currentBeneficiaryIds = this.data.currentParticipants.map(p => p.idBeneficiario);
        this.availableBeneficiaries = beneficiaries.filter(ben => !currentBeneficiaryIds.includes(ben.idBeneficiario));
      },
      error: (err) => {
        console.error('Error al cargar beneficiarios disponibles:', err);
      },
    });
  }

  assignBeneficiary(): void {
    if (this.beneficiaryForm.invalid) {
      this.beneficiaryForm.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.beneficiaryForm.value);
  }
}
