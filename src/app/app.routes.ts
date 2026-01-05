import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'happy-birthday',
    loadComponent: () => import('./welcome/welcome').then((c) => c.WelcomeComponent),
  },
  { path: '', redirectTo: '/willkommen', pathMatch: 'full' },
  {
    path: 'spielanleitung',
    loadComponent: () => import('./how-to-play/how-to-play').then((m) => m.HowToPlayComponent),
  },
  {
    path: 'karte',
    loadComponent: () => import('./map/map').then((m) => m.MapComponent),
  },
  {
    path: 'tandemsprung',
    loadComponent: () => import('./tandemsprung/tandemsprung').then((m) => m.TandemsprungComponent),
  },
  {
    path: 'eoft',
    loadComponent: () => import('./eoft/eoft').then((m) => m.EoftComponent),
  },
  {
    path: 'reisemesse',
    loadComponent: () => import('./reisemesse/reisemesse').then((m) => m.ReisemesseComponent),
  },
  {
    path: 'oelmassage',
    loadComponent: () => import('./oelmassage/oelmassage').then((m) => m.OelmassageComponent),
  },
  {
    path: 'die-toten-hosen',
    loadComponent: () =>
      import('./die-toten-hosen/die-toten-hosen').then((m) => m.DieTotenHosenComponent),
  },
  {
    path: 'polterabend',
    loadComponent: () => import('./polterabend/polterabend').then((m) => m.PolterabendComponent),
  },
  {
    path: 'flitterwochen',
    loadComponent: () =>
      import('./flitterwochen/flitterwochen').then((m) => m.FlitterwochenComponent),
  },
  {
    path: 'tanzkurs',
    loadComponent: () => import('./tanzkurs/tanzkurs').then((m) => m.TanzkursComponent),
  },
  {
    path: 'musikabend',
    loadComponent: () => import('./musikabend/musikabend').then((m) => m.MusikabendComponent),
  },
  {
    path: 'hochzeit',
    loadComponent: () => import('./hochzeit/hochzeit').then((m) => m.HochzeitComponent),
  },
  { path: '**', redirectTo: '/happy-birthday', pathMatch: 'full' },
];
