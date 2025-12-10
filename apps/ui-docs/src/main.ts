import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AppRootComponent } from './app/app-root.component';

bootstrapApplication(AppRootComponent, {
  providers: [provideRouter(routes)],
});
