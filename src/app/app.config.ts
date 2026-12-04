import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { providePrimeNG } from 'primeng/config'; 
import Aura from '@primeuix/themes/aura'; 
import { provideAnimationsAsync } 
  from '@angular/platform-browser/animations/async'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    provideAnimationsAsync(), 
    providePrimeNG({ 
      theme: { 
        preset: Aura 
      }, 
      ripple: true 
    }) 
  ]
};


 


 


