import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((module) => module.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((module) => module.About),
  },
  { path: '**', redirectTo: '' },
];
