import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LanguageService } from 'services/language.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'language-selector',
  imports: [TranslatePipe],
  templateUrl: './language-selector.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSelector {
  #languageService = inject(LanguageService);
  currentLang = this.#languageService.currentLang;

  languages = signal([
    { code: 'en', flag: '🇺🇸' },
    { code: 'es', flag: '🇪🇸' },
    { code: 'fr', flag: '🇫🇷' },
    { code: 'it', flag: '🇮🇹' },
  ]);

  changeLanguage(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedLanguage = selectElement.value;
    this.#languageService.changeLanguage(selectedLanguage);
  }
}
