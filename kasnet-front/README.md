# KasNetSocial - Frontend Web App

KasNetSocial es una plataforma integral de gestión sociocomunitaria diseñada para ONGs y asociaciones. Esta aplicación cliente (Frontend) proporciona la interfaz gráfica a través de la cual los administradores, empleados y voluntarios interactúan con el sistema para gestionar proyectos, realizar fichajes, administrar beneficiarios y consultar informes analíticos.

## Tecnologías y Stack Técnico

El proyecto utiliza un ecosistema moderno para el desarrollo web, garantizando rendimiento, escalabilidad y una experiencia de usuario (UX) rica:

* **Framework:** Angular 18 (Standalone Components)
* **Lenguaje:** TypeScript
* **Diseño y UI:** Angular Material & SCSS (Vanilla)
* **Gestión de Estado:** RxJS (Reactivity & BehaviorSubjects)
* **Peticiones HTTP:** HttpClient (con Interceptores nativos)
* **Gráficos y Visualización:** Chart.js & ng2-charts

## Metodología, Patrones y Ejemplos Clave

Se ha seguido una arquitectura limpia orientada a componentes y diseño responsivo. A continuación, se detallan las técnicas principales apoyadas por extractos de código representativos:

### 1. Standalone Components
Eliminación total de la arquitectura antigua basada en `NgModules`. Cada componente es ahora autónomo y declara de forma explícita sus propias dependencias, mejorando drásticamente el rendimiento mediante *tree-shaking*.

```typescript
// Ejemplo de Standalone Component (BeneficiariosListComponent)
@Component({
  selector: 'app-beneficiarios-list',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatIconModule, 
    MatButtonModule, 
    RouterLink
  ],
  templateUrl: './beneficiarios-list.component.html',
  styleUrls: ['./beneficiarios-list.component.scss'],
})
export class BeneficiariosListComponent implements OnInit {
  // Lógica de negocio...
}
```

### 2. Seguridad e Interceptores Funcionales
En lugar de interceptores basados en clases de versiones anteriores, Angular 18 implementa interceptores puramente funcionales. El `AuthInterceptor` atrapa todas las llamadas salientes y les adjunta el JWT.

```typescript
// Fragmento de auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    // Clonamos la petición e incrustamos el token Bearer
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  return next(req);
};
```

### 3. Programación Reactiva con RxJS
Se emplea un uso intensivo de flujos asíncronos y variables reactivas (ej. `BehaviorSubject`) para asegurar que todo el portal se refresque en tiempo real sin recargar la página.

```typescript
// Fragmento de auth.service.ts
export class AuthService {
  // Estado reactivo que avisa a cualquier componente de cambios de rol
  private userRolesSubject = new BehaviorSubject<string[]>(this.getRoles());
  userRoles$ = this.userRolesSubject.asObservable();

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, credentials).pipe(
      tap((response: any) => {
        this.saveToken(response.token);
        this.userRolesSubject.next(this.getRoles()); // Notifica el cambio de estado
      })
    );
  }
}
```

### 4. Estilos Centralizados y Tematización Dinámica
Uso de un archivo global `styles.scss` que implementa variables CSS nativas (`--primary-color`, `--bg-surface`, etc.) para gestionar el diseño de manera centralizada y habilitar un cambio instantáneo entre Modo Claro y Oscuro cambiando un atributo global `[data-theme="dark"]`.

## Instalación y Configuración Local

### 1. Requisitos previos
* Node.js (Versión LTS recomendada, ej. v20.x)
* npm instalado.
* Angular CLI instalado globalmente (`npm install -g @angular/cli`).

### 2. Instalación de Dependencias
```bash
npm install
```

### 3. Ejecución del Proyecto
Para levantar el servidor de desarrollo en `http://localhost:4200/`:
```bash
ng serve
```

## Estructura Principal de Directorios
* `src/app/core/`: Interceptores, Guards y Servicios globales compartidos (Lógica de negocio).
* `src/app/pages/`: Vistas completas de la aplicación (Dashboard, Listas, Detalles).
* `src/app/components/`: Componentes reutilizables y modales.
* `src/styles.scss`: Núcleo central del diseño UI y modo oscuro.
