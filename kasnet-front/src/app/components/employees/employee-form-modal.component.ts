import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { Empleado } from '../../core/models/empleado.model';
import { UsuarioService } from '../../core/services/usuario/usuario';
import { Usuario } from '../../core/services/usuario/usuario.models';

export interface EmployeeFormModalData {
  empleado?: Empleado | null;
  usuariosVinculados: number[];
}

@Component({
  selector: 'app-employee-form-modal',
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
  templateUrl: './employee-form-modal.component.html',
  styleUrls: ['./employee-form-modal.component.scss'],
})
export class EmployeeFormModalComponent implements OnInit {
  employeeForm!: FormGroup;
  isEditing = false;
  usuariosDisponibles: Usuario[] = [];

  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);

  constructor(
    public dialogRef: MatDialogRef<EmployeeFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmployeeFormModalData,
  ) {}

  ngOnInit(): void {
    const empleado = this.data?.empleado ?? null;
    this.isEditing = !!empleado;

    this.employeeForm = this.fb.group({
      idUsuario: [empleado?.idUsuario ?? null, Validators.required],
      dni: [empleado?.dni ?? '', Validators.required],
      nombre: [empleado?.nombre ?? '', Validators.required],
      apellidos: [empleado?.apellidos ?? '', Validators.required],
      telefono: [empleado?.telefono ?? ''],
      emailPersonal: [empleado?.emailPersonal ?? '', Validators.email],
      tipoPersonal: [{ value: empleado?.tipoPersonal ?? '', disabled: true }, Validators.required],
      fechaContratacion: [empleado?.fechaContratacion ? new Date(empleado.fechaContratacion) : null],
      estado: [empleado?.estado ?? 'ACTIVO', Validators.required],
    });

    this.cargarUsuarios();
    this.employeeForm.get('idUsuario')!.valueChanges.subscribe((idUsuario) => {
      this.derivarTipoPersonal(idUsuario);
    });
  }

  private cargarUsuarios(): void {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (usuarios) => {
        const yaVinculados = new Set(this.data?.usuariosVinculados ?? []);
        const idActual = this.data?.empleado?.idUsuario;
        this.usuariosDisponibles = usuarios.filter((u) => {
          if (u.rol === 'ROLE_ADMIN') return false;
          if (u.idUsuario === idActual) return true;
          return !yaVinculados.has(u.idUsuario);
        });
        if (this.isEditing) {
          this.derivarTipoPersonal(this.employeeForm.get('idUsuario')!.value);
        }
      },
      error: (err) => console.error('Error al cargar usuarios:', err),
    });
  }

  private derivarTipoPersonal(idUsuario: number | null): void {
    const tipoControl = this.employeeForm.get('tipoPersonal')!;
    if (idUsuario == null) {
      tipoControl.setValue('');
      return;
    }
    const usuario = this.usuariosDisponibles.find((u) => u.idUsuario === idUsuario);
    if (!usuario) {
      tipoControl.setValue('');
      return;
    }
    const tipo = usuario.rol === 'ROLE_EMPLEADO' ? 'CONTRATADO'
      : usuario.rol === 'ROLE_VOLUNTARIO' ? 'VOLUNTARIO'
      : '';
    tipoControl.setValue(tipo);
  }

  save(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    const valor = this.employeeForm.getRawValue();
    this.dialogRef.close({
      ...valor,
      fechaContratacion: this.formatearFecha(valor.fechaContratacion),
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