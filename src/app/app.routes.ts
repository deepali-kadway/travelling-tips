import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'tips',
    loadComponent: () => import('./pages/tips/tips.page').then( m => m.TipsPage)
  },
  {
    path: 'luxury',
    loadComponent: () => import('./pages/luxury/luxury.page').then( m => m.LuxuryPage)
  },
  {
    path: 'tickets',
    loadComponent: () => import('./pages/tickets/tickets.page').then( m => m.TicketsPage)
  },
];
