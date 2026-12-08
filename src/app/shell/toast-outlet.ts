import { Component, inject } from '@angular/core';
import { Icon } from '@shared/ui/icon';
import { type Toast, ToastService } from '@core/toast/toast-service';

/**
 * Renders toasts. Errors use role="alert" (announced immediately), others
 * role="status". Hovering or focusing the stack pauses auto-dismiss.
 */
@Component({
  selector: 'app-toast-outlet',
  imports: [Icon],
  template: `
    <section
      aria-label="Notifications"
      class="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end"
      (mouseenter)="toasts.pause(true)"
      (mouseleave)="toasts.pause(false)"
      (focusin)="toasts.pause(true)"
      (focusout)="toasts.pause(false)"
    >
      @for (toast of toasts.toasts(); track toast.id) {
        <div
          [attr.role]="toast.tone === 'error' ? 'alert' : 'status'"
          class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border border-line bg-surface-raised px-4 py-3 shadow-lg shadow-black/30"
        >
          <span
            aria-hidden="true"
            class="mt-1.5 size-2 shrink-0 rounded-full"
            [class]="dot(toast)"
          ></span>
          <p class="flex-1">{{ toast.message }}</p>
          @if (toast.action; as action) {
            <button
              type="button"
              class="font-semibold text-link hover:underline"
              (click)="action.run(); toasts.dismiss(toast.id)"
            >
              {{ action.label }}
            </button>
          }
          <button
            type="button"
            class="-mr-1 rounded-sm px-1 text-fg-muted hover:text-fg"
            aria-label="Dismiss notification"
            (click)="toasts.dismiss(toast.id)"
          >
            <ui-icon name="close" />
          </button>
        </div>
      }
    </section>
  `,
})
export class ToastOutlet {
  protected readonly toasts = inject(ToastService);

  protected dot(toast: Toast): string {
    switch (toast.tone) {
      case 'success':
        return 'bg-success';
      case 'error':
        return 'bg-danger-fg';
      case 'info':
        return 'bg-info';
    }
  }
}
