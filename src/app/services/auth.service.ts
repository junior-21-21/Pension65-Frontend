import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // 1. Apunta a tu endpoint de login
  private loginUrl = 'http://localhost:5199/api/Usuarios/login';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  // 2. Método de Login
  login(credentials: { username: string, password: string }): Observable<any> {
    return this.http.post<any>(this.loginUrl, credentials)
      .pipe(
        tap(response => this.saveToken(response.token)) // Guarda el token si el login es exitoso
      );
  }

  // 3. Guarda el token en el almacenamiento local del navegador
  private saveToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  // 4. Obtiene el token
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // 5. Verifica si el usuario está logueado (si existe un token)
  isLoggedIn(): boolean {
    return !!this.getToken(); // '!!' convierte el string (o null) a un booleano
  }

  // 6. Cierra la sesión
  logout(): void {
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']); // Redirige al login
  }
}