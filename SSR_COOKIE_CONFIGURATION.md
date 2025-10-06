# ngx-cookie-service-ssr Configuration for Angular 20+

This document explains how to configure `ngx-cookie-service-ssr` with the new Angular SSR architecture using `@angular/ssr/node` and `AngularNodeAppEngine`.

## Problem

The official documentation for `ngx-cookie-service-ssr` shows configuration for older Angular versions that used a different server structure with `res.render()`. In Angular 17+ with the new SSR architecture, the server structure has changed to use `AngularNodeAppEngine`.

## Solution

### 1. Install Required Dependencies

```bash
npm install ngx-cookie-service-ssr --save
npm install cookie-parser --save
npm install --save-dev @types/cookie-parser
```

### 2. Configure server.ts

The key changes in `server.ts`:

1. Import `cookie-parser` middleware
2. Add the middleware to the Express app
3. Pass REQUEST and RESPONSE through the render context when calling `angularApp.handle()`

```typescript
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import cookieParser from 'cookie-parser';
import { join } from 'node:path';

const app = express();
const angularApp = new AngularNodeAppEngine();

// Add cookie-parser middleware
app.use(cookieParser());

// Handle Angular SSR requests with REQUEST and RESPONSE context
app.use((req, res, next) => {
  angularApp
    .handle(req, {
      REQUEST: () => req,
      RESPONSE: () => res,
    })
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});
```

### 3. Configure app.config.ts

Add `SsrCookieService` to the providers in your main app config:

```typescript
import { SsrCookieService } from 'ngx-cookie-service-ssr';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    SsrCookieService,
  ],
};
```

### 4. Use the Service

Now you can inject and use `SsrCookieService` in your components and services:

```typescript
import { inject, Injectable } from '@angular/core';
import { SsrCookieService } from 'ngx-cookie-service-ssr';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  cookie = inject(SsrCookieService);

  changeLanguage(lang: string) {
    this.cookie.set('lang', lang);
  }

  getCurrentLanguage(): string {
    return this.cookie.get('lang') || 'en';
  }
}
```

## How It Works

1. **cookie-parser middleware**: Parses cookies from the HTTP request and attaches them to `req.cookies`
2. **Render context**: The `REQUEST` and `RESPONSE` are passed to Angular's rendering context through the second parameter of `angularApp.handle()`
3. **Dependency Injection**: `ngx-cookie-service-ssr` uses Angular's DI to access these tokens and read/write cookies appropriately
4. **SSR compatibility**: During SSR, cookies are read from the request; in the browser, they're read from `document.cookie`

## Key Differences from Old Documentation

The old documentation showed:

```typescript
server.get('*', (req, res) => {
  res.render(indexHtml, {
    req,
    providers: [
      { provide: 'REQUEST', useValue: req },
      { provide: 'RESPONSE', useValue: res },
    ],
  });
});
```

With the new `AngularNodeAppEngine`, providers are passed through the render context instead of being directly in the providers array.

## Testing

To test if cookies are working correctly in SSR:

1. Start the development server: `ng serve`
2. Build for production with SSR: `ng build`
3. Run the SSR server: `npm run serve:ssr:fh-i18n`
4. Check the Network tab in DevTools to see if cookies are being set/read correctly
