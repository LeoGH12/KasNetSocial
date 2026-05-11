import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { NgClass } from '@angular/common';

export interface DatosModal {
  titulo: string;
  mensaje: string;
  esPeligroso?: boolean; // true => botón rojo y tono de aviso. Por defecto false.
  icono?: string; // Icono del header. Si no se pasa, se elige según esPeligroso.
  mostrarCancelar?: boolean; // Si es false, modal en modo aviso (solo Aceptar). Por defecto true.
  textoConfirmar?: string; // Texto del botón principal. Por defecto según esPeligroso.
}

@Component({
  selector: 'app-modal-confirmacion',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule, NgClass],
  templateUrl: './modal-confirmacion.component.html',
  styleUrl: './modal-confirmacion.component.scss'
})
export class ModalConfirmacionComponent {

  constructor(
    public dialogRef: MatDialogRef<ModalConfirmacionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DatosModal
  ) {}

  get esPeligroso(): boolean {
    return this.data.esPeligroso ?? false;
  }

  get icono(): string {
    return this.data.icono ?? (this.esPeligroso ? 'warning' : 'help_outline');
  }

  get mostrarCancelar(): boolean {
    return this.data.mostrarCancelar ?? true;
  }

  get textoConfirmar(): string {
    return this.data.textoConfirmar ?? (this.esPeligroso ? 'Eliminar' : 'Confirmar');
  }
}
