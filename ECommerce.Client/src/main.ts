import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // تم إضافة Component

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));