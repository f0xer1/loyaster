import { Component, computed, input } from '@angular/core';
import { LIFECYCLE_STEPS, type LifecycleStep } from '@shared/models/account';
import { Icon } from '@shared/ui';

/** Account lifecycle. Steps up to the current one are done; the rest are not started. */
@Component({
  selector: 'app-status-stepper',
  imports: [Icon],
  template: `
    <ol class="flex justify-between" aria-label="Account lifecycle">
      @for (step of steps(); track step.name; let first = $first) {
        <li
          class="relative grid flex-1 justify-items-center gap-2 text-center"
          [attr.aria-current]="step.current ? 'step' : null"
        >
          @if (!first) {
            <span
              aria-hidden="true"
              class="absolute top-3.5 right-1/2 w-full border-t-[1.5px] border-dashed"
              [class]="step.done ? 'border-success' : 'border-fg-muted'"
            ></span>
          }
          <span
            aria-hidden="true"
            class="z-10 grid size-7 place-items-center rounded-full border-[1.5px] bg-surface"
            [class]="
              step.done
                ? 'border-success text-success'
                : 'border-dashed border-fg-muted text-fg-muted'
            "
          >
            @if (step.done) {
              <ui-icon name="check" [size]="14" />
            }
          </span>
          <span [class.font-semibold]="step.current">{{ step.name }}</span>
          <span class="sr-only">{{ step.done ? 'completed' : 'not started' }}</span>
        </li>
      }
    </ol>
  `,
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
