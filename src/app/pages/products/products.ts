import { LanguageSelector } from 'components/language-selector/language-selector';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'products',
  imports: [RouterLink, LanguageSelector],
  templateUrl: './products.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Products {

}
