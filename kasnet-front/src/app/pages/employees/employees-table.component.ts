import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { EmpleadoService } from '../../core/services/empleado.service';
import { Empleado } from '../../core/models/empleado.model';
import { AuthService } from '../../core/auth/auth';
import { UsuarioService } from '../../core/services/usuario/usuario';
import { ModalConfirmacionComponent } from '../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { EmployeeFormModalComponent } from '../../components/employees/employee-form-modal.component';
type EmpleadoVista = Empleado & {
  nombreCompleto: string;
  rolUsuario: string;
  rolUsuarioLabel: string;
};

@Component({
  selector: 'app-employees-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    NgClass,
    MatDialogModule,
  ],
  templateUrl: './employees-table.component.html',
  styleUrls: ['./employees-table.component.scss'],
})
export class EmployeesTableComponent implements OnInit {
  private readonly empleadoService = inject(EmpleadoService);
  private readonly authService = inject(AuthService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly dialog = inject(MatDialog);

  employees: EmpleadoVista[] = [];
  displayedColumns: string[] = [
    'dni',
    'nombreCompleto',
    'rolUsuario',
    'estado',
    'acciones',
  ];

  isAdmin = false;

  ngOnInit(): void {
    const roles = this.authService.getRoles();
    this.isAdmin = roles.includes('ROLE_ADMIN');
    this.loadEmployees();
  }

  loadEmployees(): void {
    forkJoin({
      empleados: this.empleadoService.obtenerTodosEmpleados(),
      usuarios: this.usuarioService.obtenerUsuarios(),
    }).subscribe({
      next: ({ empleados, usuarios }) => {
        const usuariosPorId = new Map(usuarios.map((u) => [u.idUsuario, u]));
        this.employees = empleados.map((emp) => {
          const rol = emp.idUsuario != null ? usuariosPorId.get(emp.idUsuario)?.rol ?? '' : '';
          return {
            ...emp,
            nombreCompleto: `${emp.nombre} ${emp.apellidos}`,
            rolUsuario: rol,
            rolUsuarioLabel: this.etiquetaRol(rol),
          };
        });
      },
      error: (err) => {
        console.error('Error al cargar empleados:', err);
      },
    });
  }

  private etiquetaRol(rol: string): string {
    switch (rol) {
      case 'ROLE_ADMIN': return 'Administrador';
      case 'ROLE_EMPLEADO': return 'Empleado';
      case 'ROLE_VOLUNTARIO': return 'Voluntario';
      default: return 'Sin usuario';
    }
  }

  openEmployeeFormModal(employeeToEdit?: Empleado): void {
    const usuariosVinculados = this.employees
      .map((e) => e.idUsuario)
      .filter((id): id is number => id != null);

    const dialogRef = this.dialog.open(EmployeeFormModalComponent, {
      width: '900px',
      disableClose: true,
      data: {
        empleado: employeeToEdit ? { ...employeeToEdit } : null,
        usuariosVinculados,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const operation = employeeToEdit
          ? this.empleadoService.actualizarEmpleado(employeeToEdit.idEmpleado, result)
          : this.empleadoService.crearEmpleado(result);

        operation.subscribe({
          next: () => {
            this.loadEmployees();
          },
          error: (err) => {
            console.error('Error al guardar empleado:', err);
          },
        });
      }
    });
  }

  deleteEmployee(idEmpleado: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Empleado',
        mensaje: '¿Estás seguro de que deseas eliminar este empleado? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.empleadoService.eliminarEmpleado(idEmpleado).subscribe({
          next: () => {
            this.loadEmployees();
          },
          error: (err) => {
            console.error('Error al eliminar empleado:', err);
          },
        });
      }
    });
  }
}
