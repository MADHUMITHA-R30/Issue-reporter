import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component'; // ✅ correct
import { routes } from './app/app.routes'; // ✅ correct

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)],
});
