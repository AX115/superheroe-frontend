import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Completa todos los campos';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    console.log('Intentando login con:', this.email);

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res: any) => {
        console.log('Respuesta:', res);
        if (res && res.token) {
          this.auth.setLoginData(res.nombre, res.token);
          alert(`✅ ¡Bienvenido ${res.nombre}!`);
          this.router.navigate(['/catalog']);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        if (err.status === 401) {
          this.errorMessage = '❌ Correo o contraseña incorrectos';
        } else if (err.status === 0) {
          this.errorMessage = '❌ No se puede conectar al backend. ¿Está corriendo?';
        } else {
          this.errorMessage = err.error?.message || 'Error al iniciar sesión';
        }
        this.loading = false;
      }
    });
  }
}