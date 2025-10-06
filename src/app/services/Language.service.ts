import { inject, Injectable } from '@angular/core';
import { SsrCookieService } from 'ngx-cookie-service-ssr';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  cookie = inject(SsrCookieService);

  changeLanguage(lang: string) {
    console.log(`Language changed to: ${lang}`);
    this.cookie.set('lang', lang);
  }
}
