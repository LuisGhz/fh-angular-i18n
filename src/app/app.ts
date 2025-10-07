import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SsrCookieService } from 'ngx-cookie-service-ssr';
import { LanguageService } from 'services/Language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  #cookieService = inject(SsrCookieService);
  #languageService = inject(LanguageService);

  ngOnInit(): void {
    console.log({ cookie: this.#cookieService.get('lang') });
    const lang = this.#cookieService.check('lang') ? this.#cookieService.get('lang') : 'en';
    this.#languageService.changeLanguage(lang);
  }
}
