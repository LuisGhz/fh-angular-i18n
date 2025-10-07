import { LanguageSelector } from 'components/language-selector/language-selector';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'products',
  imports: [RouterLink, LanguageSelector, TranslatePipe],
  templateUrl: './products.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Products {

}
