import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import * as tasksEffects from './store/tasks/tasks.effects';
import { tasksFeature } from './store/tasks/tasks.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Register the 'tasks' NgRx feature slice
    provideStore({
      [tasksFeature.name]: tasksFeature.reducer,
    }),
    // Register functional effects that sync with Dexie (IndexedDB)
    provideEffects(tasksEffects),
    // Enable Redux DevTools browser extension in development
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
    }),
  ],
};
