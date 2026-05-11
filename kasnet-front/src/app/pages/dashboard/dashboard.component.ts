import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../core/auth/auth';

interface ModuloHome {
  titulo: string;
  icono: string;
  ruta: string;
  rolesPermitidos: string[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  rolUsuario: string[] = [];
  modulos: ModuloHome[] = [
    {
      titulo: 'Usuarios',
      icono: 'manage_accounts',
      ruta: '/admin/users',
      rolesPermitidos: ['ROLE_ADMIN'],
    },
    {
      titulo: 'Empleados',
      icono: 'badge',
      ruta: '/employees',
      rolesPermitidos: ['ROLE_ADMIN'],
    },
    {
      titulo: 'Proyectos',
      icono: 'folder_special',
      ruta: '/projects',
      rolesPermitidos: ['ROLE_ADMIN', 'ROLE_EMPLEADO', 'ROLE_VOLUNTARIO'],
    },
    {
      titulo: 'Beneficiarios',
      icono: 'groups',
      ruta: '/beneficiarios',
      rolesPermitidos: ['ROLE_ADMIN', 'ROLE_EMPLEADO', 'ROLE_VOLUNTARIO'],
    },
    {
      titulo: 'Tutores',
      icono: 'escalator_warning',
      ruta: '/tutores',
      rolesPermitidos: ['ROLE_ADMIN', 'ROLE_EMPLEADO', 'ROLE_VOLUNTARIO'],
    },
    {
      titulo: 'Reportes',
      icono: 'insights',
      ruta: '/reports',
      rolesPermitidos: ['ROLE_ADMIN', 'ROLE_EMPLEADO'],
    },
    {
      titulo: 'Fichajes',
      icono: 'schedule',
      ruta: '/fichajes',
      rolesPermitidos: ['ROLE_ADMIN', 'ROLE_EMPLEADO', 'ROLE_VOLUNTARIO'],
    },
  ];

  ngOnInit(): void {
    this.authService.userRoles$.subscribe(roles => {
      this.rolUsuario = roles;
    });
  }

  modulosVisibles(): ModuloHome[] {
    return this.modulos.filter(m =>
      m.rolesPermitidos.some(rol => this.rolUsuario.includes(rol)),
    );
  }

  abrirModulo(modulo: ModuloHome): void {
    this.router.navigate([modulo.ruta]);
  }
}