import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: {} as any },
  { path: 'login', component: {} as any },
  { path: 'profile', component: {} as any },
  { path: '**', redirectTo: 'dashboard' }
];
