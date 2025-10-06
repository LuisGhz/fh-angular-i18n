import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SsrCookieService } from 'ngx-cookie-service-ssr';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  #cookieService = inject(SsrCookieService);

  ngOnInit(): void {
    const lang = this.#cookieService.get('lang');
    console.log('Current language from cookie:', lang);
  }
}
