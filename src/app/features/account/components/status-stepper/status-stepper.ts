import { Component, computed, input } from '@angular/core';
import { LIFECYCLE_STEPS, type LifecycleStep } from '@shared/models/account';
import { Icon } from '@shared/ui';

@Component({
  selector: 'app-status-stepper',
  imports: [Icon],
  templateUrl: './status-stepper.html',
})
export class StatusStepper {
  readonly current = input.required<LifecycleStep>();

  protected readonly steps = computed(() => {
    const at = LIFECYCLE_STEPS.indexOf(this.current());
    return LIFECYCLE_STEPS.map((name, index) => ({
      name,
      done: index <= at,
      current: index === at,
    }));
  });
}
