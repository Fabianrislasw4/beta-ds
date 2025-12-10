import { Routes } from '@angular/router';
import { DocsLayoutComponent } from './layout/docs-layout.component';
import { ButtonDocsComponent } from './pages/button-docs/button-docs.component';


export const routes: Routes = [
  {
    path: '',
    component: DocsLayoutComponent,
    children: [
      {path: 'button', component: ButtonDocsComponent},
      {path: '', redirectTo: 'button', pathMatch: 'full'},
    ]
  }
];

export const appRoutes: Routes = routes;
