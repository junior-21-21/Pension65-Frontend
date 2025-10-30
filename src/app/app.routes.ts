import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { BeneficiarioListComponent } from './components/beneficiario-list/beneficiario-list.component';
import { BeneficiarioFormComponent } from './components/beneficiario-form/beneficiario-form.component';
import { ReportesComponent } from './components/reportes/reportes.component';
import { LoginComponent } from './components/login/login.component'; // <-- 1. Importa Login
import { authGuard } from './services/auth.guard'; // <-- 2. Importa el Guardián

export const routes: Routes = [
  
  // 3. Ruta PÚBLICA (Login)
  { path: 'login', component: LoginComponent },

  // 4. Rutas PRIVADAS (Protegidas por el guardián)
  { 
    path: '', // La ruta principal (antes era Inicio)
    component: InicioComponent, 
    canActivate: [authGuard] // <-- PROTEGIDA
  },
  { 
    path: 'beneficiarios', 
    component: BeneficiarioListComponent, 
    canActivate: [authGuard] // <-- PROTEGIDA
  },
  { 
    path: 'beneficiarios/nuevo', 
    component: BeneficiarioFormComponent, 
    canActivate: [authGuard] // <-- PROTEGIDA
  },
  { 
    path: 'beneficiarios/editar/:dni', 
    component: BeneficiarioFormComponent, 
    canActivate: [authGuard] // <-- PROTEGIDA
  },
  { 
    path: 'reportes', 
    component: ReportesComponent, 
    canActivate: [authGuard] // <-- PROTEGIDA
  },
  
  // 5. Redirección: si entras a una ruta no válida, te manda al login
  { path: '**', redirectTo: '/login' }
];