import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Signal para el usuario actual (reactivo)
  currentUser = signal<{ nombre: string } | null>(null);
  
  private apiUrl = '/api/auth/login';

  constructor(private http: HttpClient) {
    // Al cargar la app, revisamos si ya hay un usuario en el localStorage
    const savedUser = localStorage.getItem('user_name');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      this.currentUser.set({ nombre: savedUser });
    }
  }

  // Iniciar sesión
  login(credentials: { email: string; password: string }): Observable<any> {
    console.log('AuthService.login - Llamado con:', credentials.email);
    return this.http.post(this.apiUrl, credentials).pipe(
      tap((res: any) => {
        console.log('Respuesta del login:', res);
        if (res.token) {
          localStorage.setItem('token', res.token);
          if (res.nombre) {
            localStorage.setItem('user_name', res.nombre);
            this.currentUser.set({ nombre: res.nombre });
          }
        }
      })
    );
  }

  // Guardar datos después de login exitoso
  setLoginData(nombre: string, token: string): void {
    console.log('setLoginData - Guardando:', nombre);
    localStorage.setItem('token', token);
    localStorage.setItem('user_name', nombre);
    this.currentUser.set({ nombre });
  }

  // Cerrar sesión
  logout(): void {
    console.log('logout - Cerrando sesión');
    localStorage.removeItem('token');
    localStorage.removeItem('user_name');
    this.currentUser.set(null);
  }

  // Verificar si hay sesión activa
  isLoggedIn(): boolean {
    return !!this.currentUser();
  }

  // Obtener el token
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}