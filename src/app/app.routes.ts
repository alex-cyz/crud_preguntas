import { Routes } from '@angular/router';
import { Preguntas } from './preguntas/preguntas';

export const routes: Routes = [
  {
    path: 'preguntas',
    component: Preguntas
  },
  {
    path: '',
    redirectTo: '/preguntas',
    pathMatch: 'full'
  }
];
