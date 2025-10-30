import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service'; // Importa tu servicio

export const authGuard: CanActivateFn = (route, state) => {
  
  // Inyecta los servicios
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // Si está logueado, permite el acceso
    return true; 
  } else {
    // Si NO está logueado, redirige al login
    router.navigate(['/login']);
    return false;
  }
};