import { Routes } from '@angular/router';

import { AuthComponent } from './components/auth/auth.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './services/auth.guard';
import { TripComponent } from './components/trip/trip.component';
import { TripsComponent } from './components/trips/trips.component';
import { SharedTripComponent } from './components/shared-trip/shared-trip.component';
import { LayoutComponent } from './components/layout/layout.component';
import { StagePlaceholderComponent } from './shared/stage-placeholder/stage-placeholder.component';

export const routes: Routes = [
  {
    path: 'auth',
    pathMatch: 'full',
    component: AuthComponent,
    title: 'Discoveroo - Authentication',
  },

  {
    path: 's',
    children: [
      {
        path: 't/:token',
        component: SharedTripComponent,
        title: 'Discoveroo - Shared Trip',
      },

      { path: '**', redirectTo: '/home', pathMatch: 'full' },
    ],
  },

  {
    path: '',
    canActivate: [AuthGuard],
    component: LayoutComponent,
    children: [
      {
        path: 'dream',
        component: StagePlaceholderComponent,
        data: { stage: 'dream' },
        title: 'Discoveroo - Dream',
      },
      {
        path: 'home',
        component: DashboardComponent,
        title: 'Discoveroo - Map',
      },
      {
        path: 'explore',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'trips',
        children: [
          {
            path: '',
            component: TripsComponent,
            title: 'Discoveroo - Trips',
          },
          {
            path: ':id',
            component: TripComponent,
            title: 'Discoveroo - Trip',
          },
        ],
      },
      {
        path: 'remember',
        component: StagePlaceholderComponent,
        data: { stage: 'remember' },
        title: 'Discoveroo - Remember',
      },

      { path: '**', redirectTo: '/home', pathMatch: 'full' },
    ],
  },
];
