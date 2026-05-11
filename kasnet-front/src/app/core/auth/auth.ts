import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { AuthResponse, LoginRequest } from './auth.models';

/**
 * Servicio encargado de gestionar la autenticacion de usuarios, el almacenamiento de tokens JWT y el control de roles.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8080/auth';
  private readonly TOKEN_KEY = 'kasnet_token';

  private decodedToken: any | null = null;
  private _userRoles = new BehaviorSubject<string[]>([]);

  userRoles$ = this._userRoles.asObservable();

  constructor(private http: HttpClient) {
    this.decodeAndCacheToken();
    this.updateRoles();
  }

  login(credenciales: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credenciales).pipe(
      tap((respuesta) => {
        if (respuesta.token) {
          localStorage.setItem(this.TOKEN_KEY, respuesta.token);
          this.decodeAndCacheToken();
          this.updateRoles();
        }
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.decodedToken = null;
    this.updateRoles();
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  obtenerToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private decodeAndCacheToken(): void {
    const token = this.obtenerToken();
    if (!token) {
      this.decodedToken = null;
      return;
    }

    try {
      const payloadBase64Url = token.split('.')[1];
      const base64 = payloadBase64Url.replace(/-/g, '+').replace(/_/g, '/');
      this.decodedToken = JSON.parse(atob(base64));
    } catch (error) {
      console.error('Error al decodificar el token:', error);
      this.decodedToken = null;
    }
  }

  private updateRoles(): void {
    const roles = this.obtenerRolFromDecodedToken();
    this._userRoles.next(roles);
  }

  private obtenerRolFromDecodedToken(): string[] {
    if (!this.decodedToken) return [];

    const rolesRaw = this.decodedToken.roles || this.decodedToken.role || this.decodedToken.authorities;

    if (!rolesRaw) return [];
    if (typeof rolesRaw === 'string') return [rolesRaw];
    if (Array.isArray(rolesRaw)) {
      if (typeof rolesRaw[0] === 'string') return rolesRaw;
      if (rolesRaw[0].authority) return rolesRaw.map((r: any) => r.authority);
    }
    return [];
  }
  getRoles(): string[] {
    return this._userRoles.getValue();
  }

  hasRole(role: string): boolean {
    return this._userRoles.getValue().includes(role);
  }

  obtenerIdEmpleado(): number | null {
    if (!this.decodedToken) return null;

    const idEmpleado = this.decodedToken.id_empleado;

    return idEmpleado ? Number(idEmpleado) : null;
  }
}
