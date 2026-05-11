import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Tutor } from '../../core/models/tutor.model';

@Component({
  selector: 'app-tutor-form-modal',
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
  templateUrl: './tutor-form-modal.component.html',
  styleUrls: ['./tutor-form-modal.component.scss'],
})
export class TutorFormModalComponent implements OnInit {
  tutorForm!: FormGroup;
  isEditing = false;

  private fb = inject(FormBuilder);

  constructor(
    public dialogRef: MatDialogRef<TutorFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Tutor | null,
  ) {}

  ngOnInit(): void {
    this.isEditing = !!this.data;

    this.tutorForm = this.fb.group({
      dni: [this.data?.dni || ''],
      nombre: [this.data?.nombre || '', Validators.required],
      apellidos: [this.data?.apellidos || '', Validators.required],
      telefono: [this.data?.telefono || '', Validators.required],
      email: [this.data?.email || '', Validators.email],
    });
  }

  save(): void {
    if (this.tutorForm.invalid) {
      this.tutorForm.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.tutorForm.value);
  }
}
