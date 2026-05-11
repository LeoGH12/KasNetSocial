import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { TutorService } from '../../core/services/tutor.service';
import { Tutor } from '../../core/models/tutor.model';
import { BeneficiarioService } from '../../core/services/beneficiario.service';
import { Beneficiario } from '../../core/models/beneficiario.model';
import { forkJoin, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-tutor-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
  ],
  templateUrl: './tutor-detail.component.html',
  styleUrls: ['./tutor-detail.component.scss'],
})
export class TutorDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tutorService = inject(TutorService);
  private readonly beneficiarioService = inject(BeneficiarioService);

  tutor: Tutor | null = null;
  beneficiariosACargo: Beneficiario[] = [];
  isLoading = true;

  displayedColumns: string[] = ['nombreCompleto', 'estado', 'acciones'];

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (!id) {
          this.router.navigate(['/tutores']);
          return forkJoin({ tutor: of(null), beneficiarios: of([]) });
        }
        this.isLoading = true;
        const tutorId = +id;
        return forkJoin({
          tutor: this.tutorService.obtenerTutorPorId(tutorId),
          beneficiarios: this.beneficiarioService.obtenerBeneficiariosPorTutor(tutorId)
        });
      })
    ).subscribe({
      next: (result: { tutor: Tutor | null; beneficiarios: Beneficiario[] }) => {
        if (result && result.tutor) {
          this.tutor = result.tutor;
          this.beneficiariosACargo = result.beneficiarios.map(ben => ({ ...ben, nombreCompleto: `${ben.nombre} ${ben.apellidos}` }));
        }
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar datos del tutor:', err);
        this.isLoading = false;
        this.router.navigate(['/tutores']);
      },
    });
  }
}
