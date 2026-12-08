import { Component, inject } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';
import { type Toast, ToastService } from '@core/toast/toast-service';

@Component({
  selector: 'app-toast-outlet',
  imports: [Icon],
  templateUrl: './toast-outlet.html',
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
