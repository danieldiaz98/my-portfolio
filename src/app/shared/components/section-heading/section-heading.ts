import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-section-heading',
  imports: [TranslatePipe],
  template: `
    <div class="card-heading">
      <span class="card-heading__rule" aria-hidden="true"></span>
      <h2 class="bento-eyebrow">{{ titleKey() | translate }}</h2>
    </div>
  `,
})
export class SectionHeading {
  readonly titleKey = input.required<string>();
}
