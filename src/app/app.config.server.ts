import { mergeApplicationConfig, ApplicationConfig, REQUEST } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { SERVER_LANG_TOKEN } from './services/language.service';
import type { Request } from 'express';

// TODO: Currently REQUEST is null when accessed in the factory function. Find a way to properly inject it.
const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: SERVER_LANG_TOKEN,
      useFactory: (request: Request | null) => {
        const lang = request?.cookies?.['lang'] as string | undefined;
        return lang ?? 'en';
      },
      deps: [REQUEST],
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
