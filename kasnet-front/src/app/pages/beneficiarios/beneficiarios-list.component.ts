import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { BeneficiarioService } from '../../core/services/beneficiario.service';
import { Beneficiario } from '../../core/models/beneficiario.model';
import { AuthService } from '../../core/auth/auth';
import { ModalConfirmacionComponent } from '../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { BeneficiarioFormModalComponent } from '../../components/beneficiarios/beneficiario-form-modal.component';
import { RouterLink } from '@angular/router'; // Importado

@Component({
  selector: 'app-beneficiarios-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './beneficiarios-list.component.html',
  styleUrls: ['./beneficiarios-list.component.scss'],
})
export class BeneficiariosListComponent implements OnInit {
  private readonly beneficiarioService = inject(BeneficiarioService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);

  beneficiarios: Beneficiario[] = [];
  displayedColumns: string[] = [
    'dni',
    'nombreCompleto',
    'fechaNacimiento',
    'estado',
    'acciones',
  ];

  canManage = false; // ADMIN y EMPLEADO

  ngOnInit(): void {
    const roles = this.authService.getRoles(); // Usar el nuevo método
    this.canManage = roles.includes('ROLE_ADMIN') || roles.includes('ROLE_EMPLEADO');

    this.loadBeneficiarios();
  }

  loadBeneficiarios(): void {
    this.beneficiarioService.obtenerTodosBeneficiarios().subscribe({
      next: (data) => {
        this.beneficiarios = data.map(ben => ({
          ...ben,
          nombreCompleto: `${ben.nombre} ${ben.apellidos}`
        }));
      },
      error: (err) => {
        console.error('Error al cargar beneficiarios:', err);
      },
    });
  }

  openBeneficiarioFormModal(beneficiarioToEdit?: Beneficiario): void {
    const dialogRef = this.dialog.open(BeneficiarioFormModalComponent, {
      width: '950px',
      disableClose: true,
      data: beneficiarioToEdit ? { ...beneficiarioToEdit } : null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const operation = beneficiarioToEdit
          ? this.beneficiarioService.actualizarBeneficiario(beneficiarioToEdit.idBeneficiario, result)
          : this.beneficiarioService.crearBeneficiario(result);

        operation.subscribe({
          next: () => {
            this.loadBeneficiarios();
          },
          error: (err) => {
            console.error('Error al guardar beneficiario:', err);
          },
        });
      }
    });
  }

  deleteBeneficiario(idBeneficiario: number): void {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: {
        titulo: 'Eliminar Beneficiario',
        mensaje: '¿Estás seguro de que deseas eliminar este beneficiario? Esta acción es irreversible.',
        icono: 'warning',
        esPeligroso: true,
        mostrarCancelar: true,
        textoConfirmar: 'Sí, eliminar',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.beneficiarioService.eliminarBeneficiario(idBeneficiario).subscribe({
          next: () => {
            this.loadBeneficiarios();
          },
          error: (err) => {
            console.error('Error al eliminar beneficiario:', err);
          },
        });
      }
    });
  }
}
