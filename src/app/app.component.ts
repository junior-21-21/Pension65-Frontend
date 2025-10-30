import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service'; // <-- 1. Importa AuthService
import { CommonModule } from '@angular/common'; // <-- 2. Importa CommonModule

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, // <-- 3. Añade CommonModule
    RouterOutlet, 
    NavbarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Pension65-Frontend';

  // 4. Inyecta el servicio
  constructor(private authService: AuthService) {}

  // 5. Método para que el HTML sepa si estás logueado
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}