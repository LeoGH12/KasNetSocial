import { Component, OnInit, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe, NgClass } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ModalConfirmacionComponent } from '../../../components/shared/modal-confirmacion/modal-confirmacion.component';
import { UserFormModalComponent } from './user-form-modal.component';
import { UsuarioService } from '../../../core/services/usuario/usuario';
import { Usuario } from '../../../core/services/usuario/usuario.models';

@Component({
  selector: 'app-users-table',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, DatePipe, NgClass, MatDialogModule],
  templateUrl: './users-table.component.html',
  styleUrl: './users-table.component.scss'
})
export class UsersTableComponent implements OnInit {
  usuarios: Usuario[] = [];
  columnasMostradas: string[] = ['email', 'rol', 'fechaCreacion', 'acciones'];

  private usuarioService = inject(UsuarioService);
  private dialog = inject(MatDialog);

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (datos) => this.usuarios = datos,
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }

  borrarUsuario(idUsuario: number) {
    const dialogRef = this.dialog.open(ModalConfirmacionComponent, {
      width: '450px',
      disableClose: true,
      data: { titulo: 'Eliminar Usuario', mensaje: '¿Estás seguro de que deseas eliminar este usuario?', esPeligroso: true }
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        this.usuarioService.eliminarUsuario(idUsuario).subscribe({
          next: () => this.cargarUsuarios(),
          error: (err) => console.error('Error al eliminar:', err)
        });
      }
    });
  }

  abrirModalUsuario(usuarioAEditar?: Usuario) {
    const dialogRef = this.dialog.open(UserFormModalComponent, {
      width: '450px',
      disableClose: true,
      data: usuarioAEditar ? { ...usuarioAEditar } : null
    });

    dialogRef.afterClosed().subscribe(datosFormulario => {
      if (!datosFormulario) return;

      const operacion = usuarioAEditar
        ? this.usuarioService.actualizarUsuario(usuarioAEditar.idUsuario, datosFormulario)
        : this.usuarioService.crearUsuario(datosFormulario);

      operacion.subscribe({
        next: () => this.cargarUsuarios(),
        error: (err) => console.error('Error en la operación de usuario:', err)
      });
    });
  }
}
