import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LanguageSelector } from 'components/language-selector/language-selector';

@Component({
  selector: 'basic-plan',
  imports: [LanguageSelector],
  templateUrl: './basic-plan.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BasicPlan {

}
