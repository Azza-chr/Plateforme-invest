import { Routes } from '@angular/router';

export const routes: Routes = [
 {
  path: '',
  redirectTo: 'dashboard',
  pathMatch: 'full',
 },
 {
  path: 'dashboard',
  loadComponent: () =>
   import('./features/dashboard/dashboard.component').then(
    (m) => m.DashboardComponent
   ),
 },
 {
  path: 'annonces',
  loadComponent: () =>
   import('./features/annonces/annonces.component').then(
    (m) => m.AnnoncesComponent
   ),
 },
 {
  path: 'annonces/:id',
  loadComponent: () =>
   import('./features/annonce-detail/annonce-detail.component').then(
    (m) => m.AnnonceDetailComponent
   ),
 },
 {
  path: 'leads',
  loadComponent: () =>
   import('./features/leads/leads.component').then(
    (m) => m.LeadsComponent
   ),
 },
 {
  path: 'statistiques',
  loadComponent: () =>
   import('./features/statistiques/statistiques.component').then(
    (m) => m.StatistiquesComponent
   ),
 },
 {
  path: 'services',
  loadComponent: () =>
   import('./features/services/services.component').then(
    (m) => m.ServicesComponent
   ),
 },
 {
  path: 'profil',
  loadComponent: () =>
   import('./features/profil/profil.component').then(
    (m) => m.ProfilComponent
   ),
 },
 {
  path: '**',
  redirectTo: 'dashboard',
 },
];
