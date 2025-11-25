import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// NgRx

import { provideStoreDevtools } from '@ngrx/store-devtools';

// Igual que main.ts pero compatible con SSR
const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(App, {
    ...appConfig,
    providers: [
      ...(appConfig.providers ?? []),

      // Root Store vacío (requerido por NgRx)
      

     
      provideStoreDevtools({
        maxAge: 25,
        logOnly: false,
        connectInZone: true
      }),
    ]
  }, 
  context
);

export default bootstrap;
