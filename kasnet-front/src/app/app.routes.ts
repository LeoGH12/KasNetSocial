import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

/**
 * Define las rutas principales de navegacion y la proteccion de acceso a modulos mediante guards.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  {
    path: 'welcome',
    loadComponent: () => import('./pages/welcome/welcome-page.component').then(m => m.WelcomePageComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'admin/users',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/admin/users/users-table.component').then(m => m.UsersTableComponent)
  },
  {
    path: 'fichajes',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/fichajes/fichajes-history.component').then(m => m.FichajesHistoryComponent)
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/employees/employees-table.component').then(m => m.EmployeesTableComponent)
  },
  {
    path: 'projects',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/projects/projects-list.component').then(m => m.ProjectsListComponent)
  },
  {
    path: 'projects/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/projects/project-detail.component').then(m => m.ProjectDetailComponent)
  },
  {
    path: 'tutores',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/tutores/tutores-list.component').then(m => m.TutoresListComponent)
  },
  {
    path: 'tutores/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/tutores/tutor-detail.component').then(m => m.TutorDetailComponent)
  },
  {
    path: 'beneficiarios',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/beneficiarios/beneficiarios-list.component').then(m => m.BeneficiariosListComponent)
  },
  {
    path: 'beneficiarios/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/beneficiarios/beneficiario-detail.component').then(m => m.BeneficiarioDetailComponent)
  },
  {
    path: 'reports',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reports/reports-page.component').then(m => m.ReportsPageComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];
