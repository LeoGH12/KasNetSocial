import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { EmpleadoService } from '../../../../core/services/empleado.service';
import { Empleado } from '../../../../core/models/empleado.model';
import { ProyectoEmpleado } from '../../../../core/models/proyecto-empleado.model';

export interface SelectEmployeeModalData {
  projectId: number;
  currentTeam: ProyectoEmpleado[];
}

@Component({
  selector: 'app-select-employee-modal',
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
  templateUrl: './select-employee-modal.component.html',
  styleUrls: ['./select-employee-modal.component.scss'],
})
export class SelectEmployeeModalComponent implements OnInit {
  employeeForm!: FormGroup;
  availableEmployees: Empleado[] = [];

  private fb = inject(FormBuilder);
  private empleadoService = inject(EmpleadoService);

  constructor(
    public dialogRef: MatDialogRef<SelectEmployeeModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SelectEmployeeModalData,
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      idEmpleado: ['', Validators.required],
      rolProyecto: [''],
    });

    this.loadAvailableEmployees();
  }

  loadAvailableEmployees(): void {
    this.empleadoService.obtenerTodosEmpleados().subscribe({
      next: (employees) => {
        const currentEmployeeIds = this.data.currentTeam.map(member => member.idEmpleado);
        this.availableEmployees = employees.filter(emp => !currentEmployeeIds.includes(emp.idEmpleado));
      },
      error: (err) => {
        console.error('Error al cargar empleados disponibles:', err);
      },
    });
  }

  assignEmployee(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.employeeForm.value);
  }
}
