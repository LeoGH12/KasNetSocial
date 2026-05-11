import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Usuario } from '../../../core/services/usuario/usuario.models';

@Component({
  selector: 'app-user-form-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatIconModule
  ],
  templateUrl: './user-form-modal.component.html',
  styleUrl: './user-form-modal.component.scss'
})
export class UserFormModalComponent implements OnInit {
  formularioUsuario!: FormGroup;
  modoEdicion = false;

  private fb = inject(FormBuilder);

  constructor(
    public dialogRef: MatDialogRef<UserFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Usuario | null
  ) {}

  ngOnInit(): void {
    this.modoEdicion = !!this.data;

    this.formularioUsuario = this.fb.group({
      email: [this.data?.email || '', [Validators.required, Validators.email]],
      password: ['', this.modoEdicion ? [] : [Validators.required, Validators.minLength(6)]],
      rol: [this.data?.rol || 'ROLE_VOLUNTARIO', [Validators.required]]
    });
  }

  guardar(): void {
    if (this.formularioUsuario.invalid) {
      this.formularioUsuario.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.formularioUsuario.value);
  }
}
