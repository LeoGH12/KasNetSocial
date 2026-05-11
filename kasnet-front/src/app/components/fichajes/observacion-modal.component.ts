import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface DatosObservacion {
  titulo?: string;
  observaciones?: string;
  textoConfirmar?: string;
}

@Component({
  selector: 'app-observacion-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  template: `
    <div class="modal-contenedor">
      <h2 mat-dialog-title class="modal-titulo">
        <mat-icon class="icono-titulo">edit_note</mat-icon>
        {{ data.titulo || 'Observaciones del fichaje' }}
      </h2>

      <form [formGroup]="form" (ngSubmit)="guardar()">
        <mat-dialog-content>
          <mat-form-field appearance="outline" class="textarea-field">
            <mat-label>Observaciones</mat-label>
            <textarea
              matInput
              formControlName="observaciones"
              rows="5"
              placeholder="Anota aquí lo relevante de la jornada..."
            ></textarea>
          </mat-form-field>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button mat-button mat-dialog-close type="button">Cancelar</button>
          <button mat-raised-button color="primary" type="submit">
            {{ data.textoConfirmar || 'Guardar' }}
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .modal-contenedor {
      background-color: var(--bg-surface);
      color: var(--text-main);
      padding: 10px;
      min-width: 480px;
    }
    .modal-titulo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .icono-titulo {
      color: var(--primary-color);
    }
    .textarea-field {
      width: 100%;
    }
    
    .textarea-field textarea {
      color: var(--text-main) !important;
      caret-color: var(--text-main) !important;
    }
    .textarea-field textarea::placeholder {
      color: var(--text-muted) !important;
      opacity: 1 !important;
    }
  `],
})
export class ObservacionModalComponent {
  form: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<ObservacionModalComponent>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: DatosObservacion,
  ) {
    this.form = this.fb.group({
      observaciones: [data?.observaciones ?? ''],
    });
  }

  guardar(): void {
    this.dialogRef.close(this.form.value.observaciones ?? '');
  }
}