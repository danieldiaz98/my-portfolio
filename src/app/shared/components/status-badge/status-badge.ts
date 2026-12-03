import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-status-badge',
  imports: [TranslatePipe],
  template: `
    <span class="inline-flex items-center gap-2 text-sm text-cal-100/80">
      <span class="status-dot" aria-hidden="true"></span>
      {{ labelKey() | translate }}
    </span>
  `,
})
export class StatusBadge {
  readonly labelKey = input.required<string>();
}
