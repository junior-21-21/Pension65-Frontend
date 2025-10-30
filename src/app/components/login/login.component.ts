import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule // <-- Importa esto
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMensaje: string | null = null; // Para mostrar errores

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }
    
    this.errorMensaje = null; // Limpia errores previos
    
    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        // ¡Éxito! Navega a la página de Inicio
        this.router.navigate(['/']); 
      },
      error: (err) => {
        // Si falla (ej: 401 Unauthorized)
        console.error('Error de login:', err);
        this.errorMensaje = 'Usuario o contraseña incorrectos.';
      }
    });
  }
}