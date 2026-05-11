import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar';
import { CommonModule } from '@angular/common'; // Necesario para @if

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CommonModule], // Añadido CommonModule
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'kasnet-front';
  private router = inject(Router);
  showNavbar = false; // Por defecto, oculta la navbar
  private readonly rutasSinNavbar = ['/welcome', '/dashboard'];

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showNavbar = !this.rutasSinNavbar.includes(event.urlAfterRedirects);
      }
    });
  }
}
