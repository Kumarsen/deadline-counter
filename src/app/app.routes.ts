import { Routes } from '@angular/router';

export const routes: Routes = [{path: '', loadChildren: () => import('../deadline-counter/deadline-counter-module').then(m => m.DeadlineCounterModule)}];
