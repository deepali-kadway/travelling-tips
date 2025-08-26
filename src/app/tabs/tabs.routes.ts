import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { BudgetTipsComponent } from '../budget-tips/budget-tips.component';
import { LuxuriousComponent } from '../luxurious/luxurious.component';
import { TicketsComponent } from '../tickets/tickets.component';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        // component: BudgetTipsComponent
        loadComponent: () =>
          import('../pages/tips/tips.page').then((m) => m.TipsPage),
      },
      {
        path: 'tab2',
        loadComponent: () =>
          import('../pages/luxury/luxury.page').then((m) => m.LuxuryPage),
      },
      {
        path: 'tab3',
        loadComponent: () =>
          import('../pages/tickets/tickets.page').then((m) => m.TicketsPage),
      },
      {
        path: 'budget-tips',
        component: BudgetTipsComponent
      },
      {
        path: 'luxurious',
        component: LuxuriousComponent
      },
      {
        path: 'tickets',
        component: TicketsComponent
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full',
  },
];
