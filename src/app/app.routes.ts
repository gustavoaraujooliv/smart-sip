import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/main/main').then((c) => c.Main),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home'
      },
      {
        path: 'home',
        loadComponent: () => import('./features/home/home').then((c) => c.Home)
      },
      {
        path: 'history',
        loadComponent: () => import('./features/history/history').then((c) => c.History)
      },
      {
        path: 'chat',
        loadComponent: () => import('./features/chat/chat').then((c) => c.Chat)
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((c) => c.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./features/register/register').then((c) => c.Register)
  },
];
