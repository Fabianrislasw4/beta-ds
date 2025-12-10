import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/landing-page.component').then(
        (m) => m.LandingPageComponent
      ),
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/docs-layout.component').then(
        (m) => m.DocsLayoutComponent
      ),
    children: [
      {
        path: 'button',
        loadComponent: () =>
          import('./pages/button-docs/button-docs.component').then(
            (m) => m.ButtonDocsComponent
          ),
      },
    ],
  },
];
