import { Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';
import DashboardLayout from './layouts/dashboard.layout';
import SessionLayout from './layouts/sessions.layout';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: '/session/login' },
  {
    path: 'dashboard',
    //canActivate: [AuthGuard],
    component: DashboardLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      { path: 'home', loadComponent: () => import('./routes/dashboard/dashboard.page') },
      
      { path: 'client/liste', loadComponent: () => import('./routes/client/client.page') },
      { path: 'client/agence', loadComponent: () => import('./routes/client/agence.page') },
      
      { path: 'propriete/liste', loadComponent: () => import('./routes/propriete/propriete.page') },
      { path: 'propriete/type', loadComponent: () => import('./routes/propriete/type-propriete.page') },
      { path: 'propriete/form', loadComponent: () => import('./routes/propriete/proprietefe-form.page') },
      { path: 'propriete/commodites', loadComponent: () => import('./routes/propriete/commodite.page') },
      { path: 'propriete/caracteristiques', loadComponent: () => import('./routes/propriete/caracteristique.page') },

      { path: 'parametres/administrateur', loadComponent: () => import('./routes/administrateur/administrateur.page') },
      { path: 'parametres/offres', loadComponent: () => import('./routes/administrateur/administrateur.page') },
      { path: 'parametres/type-offres', loadComponent: () => import('./routes/administrateur/administrateur.page') },
      { path: 'parametres/promo-codes', loadComponent: () => import('./routes/administrateur/administrateur.page') },
      

     ]
  },
  {
    path: 'session',
    component: SessionLayout,
    children: [
      { path: 'login', loadComponent: () => import("./routes/session/login.page") }
    ]
  }
];
