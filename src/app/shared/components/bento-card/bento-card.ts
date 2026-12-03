import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-bento-card',
  template: '<ng-content />',
  host: {
    '[class]': 'cardClass()',
  },
})
export class BentoCard {
  readonly interactive = input(true);
  readonly extraClass = input('');

  protected readonly cardClass = computed(() => {
    const classes = ['bento-card'];

    if (this.interactive()) {
      classes.push('bento-card--interactive');
    }

    const extra = this.extraClass().trim();
    if (extra) {
      classes.push(extra);
    }

    return classes.join(' ');
  });
}
