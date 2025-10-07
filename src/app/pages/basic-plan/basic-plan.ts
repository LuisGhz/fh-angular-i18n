import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LanguageSelector } from 'components/language-selector/language-selector';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'basic-plan',
  imports: [LanguageSelector, TranslatePipe],
  templateUrl: './basic-plan.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BasicPlan {

}
