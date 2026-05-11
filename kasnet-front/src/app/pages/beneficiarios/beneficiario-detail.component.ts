import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { BeneficiarioService } from '../../core/services/beneficiario.service';
import { Beneficiario } from '../../core/models/beneficiario.model';
import { TutorService } from '../../core/services/tutor.service';
import { Tutor } from '../../core/models/tutor.model';
import { ProyectoService } from '../../core/services/proyecto.service';
import { Proyecto } from '../../core/models/proyecto.model';
import { forkJoin, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-beneficiario-detail',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTabsModule,
  ],
  templateUrl: './beneficiario-detail.component.html',
  styleUrls: ['./beneficiario-detail.component.scss'],
})
export class BeneficiarioDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly beneficiarioService = inject(BeneficiarioService);
  private readonly tutorService = inject(TutorService);
  private readonly proyectoService = inject(ProyectoService);

  beneficiario: Beneficiario | null = null;
  tutor: Tutor | null = null;
  proyectos: Proyecto[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (!id) {
          this.router.navigate(['/beneficiarios']);
          return of(null);
        }
        this.isLoading = true;
        return this.beneficiarioService.obtenerBeneficiarioPorId(+id);
      }),
      switchMap(beneficiario => {
        if (!beneficiario) {
          return of(null);
        }
        this.beneficiario = beneficiario;

        const tutor$ = beneficiario.idTutor
          ? this.tutorService.obtenerTutorPorId(beneficiario.idTutor)
          : of(null);

        const proyectos$ = this.proyectoService.obtenerProyectosDeBeneficiario(beneficiario.idBeneficiario);

        return forkJoin({ tutor: tutor$, proyectos: proyectos$ });
      })
    ).subscribe({
      next: (result) => {
        if (result) {
          this.tutor = result.tutor;
          this.proyectos = result.proyectos;
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar datos del beneficiario:', err);
        this.isLoading = false;
        this.router.navigate(['/beneficiarios']);
      }
    });
  }
}
