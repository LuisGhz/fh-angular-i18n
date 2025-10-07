import { inject, Injectable, InjectionToken, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SsrCookieService } from 'ngx-cookie-service-ssr';

export const SERVER_LANG_TOKEN = new InjectionToken<string>('SERVER_LANG_TOKEN');

@Injectable({ providedIn: 'root' })
export class LanguageService {
  cookie = inject(SsrCookieService);
  #translateService = inject(TranslateService);
  currentLang = signal('');

  changeLanguage(lang: string) {
    console.log(`Language changed to: ${lang}`);
    this.cookie.set('lang', lang);
    this.#translateService.use(lang);
    this.currentLang.set(lang);
  }
}
