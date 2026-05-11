import { Component, Inject, Renderer2, inject, OnInit, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { AuthService } from '../../core/auth/auth';
import { SesionFichajeService } from '../../core/services/sesion-fichaje.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly authService = inject(AuthService);
  private readonly sesionFichaje = inject(SesionFichajeService);
  private readonly router = inject(Router);

  isDarkMode = false;
  userRoles: string[] = [];
  cronometro = '00:00:00';
  cronometroVisible = false;

  private rolesSub!: Subscription;
  private cronoSub!: Subscription;
  private fichajeSub!: Subscription;

  ngOnInit(): void {
    this.rolesSub = this.authService.userRoles$.subscribe(roles => {
      this.userRoles = roles;
    });
    this.sesionFichaje.cargarEstado();

    this.cronoSub = this.sesionFichaje.cronometro$.subscribe(c => (this.cronometro = c));
    this.fichajeSub = this.sesionFichaje.fichajeAbierto$.subscribe(f => (this.cronometroVisible = !!f));
  }

  ngOnDestroy(): void {
    this.rolesSub?.unsubscribe();
    this.cronoSub?.unsubscribe();
    this.fichajeSub?.unsubscribe();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      this.renderer.setAttribute(this.document.body, 'data-theme', 'dark');
    } else {
      this.renderer.removeAttribute(this.document.body, 'data-theme');
    }
  }

  hasRole(role: string): boolean {
    return this.userRoles.includes(role);
  }
  puedeVerGestionSocial(): boolean {
    return this.hasRole('ROLE_ADMIN')
        || this.hasRole('ROLE_EMPLEADO')
        || this.hasRole('ROLE_VOLUNTARIO');
  }

  logout(): void {
    this.sesionFichaje.limpiar();
    this.authService.logout();
    this.router.navigate(['/welcome']);
  }
  goHome(): void {
    this.router.navigate(['/dashboard']);
  }
}