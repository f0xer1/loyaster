import { Injectable, signal } from '@angular/core';

export type ToastTone = 'success' | 'error' | 'info';

export interface ToastAction {
  readonly label: string;
  readonly run: () => void;
}

export interface Toast {
  readonly id: number;
  readonly tone: ToastTone;
  readonly message: string;
  readonly action?: ToastAction;
}

const LIFETIME_MS: Record<ToastTone, number> = { success: 4000, info: 5000, error: 8000 };
const MAX_VISIBLE = 4;

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly #toasts = signal<readonly Toast[]>([]);
  readonly toasts = this.#toasts.asReadonly();

  readonly #timers = new Map<number, ReturnType<typeof setTimeout>>();
  #nextId = 1;
  #paused = false;

  success(message: string, action?: ToastAction): void {
    this.show('success', message, action);
  }

  info(message: string, action?: ToastAction): void {
    this.show('info', message, action);
  }

  error(message: string, action?: ToastAction): void {
    this.show('error', message, action);
  }

  dismiss(id: number): void {
    clearTimeout(this.#timers.get(id));
    this.#timers.delete(id);
    this.#toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }

  /** Toasts must not disappear while the user is reading or focusing one (WCAG 2.2.1). */
  pause(paused: boolean): void {
    this.#paused = paused;
  }

  private show(tone: ToastTone, message: string, action?: ToastAction): void {
    // The same message twice in a row (e.g. several requests failing offline) shows once.
    if (this.#toasts().some((toast) => toast.message === message)) return;

    const toast: Toast = action
      ? { id: this.#nextId++, tone, message, action }
      : { id: this.#nextId++, tone, message };
    this.#toasts.update((toasts) => [...toasts, toast].slice(-MAX_VISIBLE));
    this.schedule(toast.id, LIFETIME_MS[tone]);
  }

  private schedule(id: number, delay: number): void {
    this.#timers.set(
      id,
      setTimeout(() => {
        if (this.#paused) {
          this.schedule(id, 1000);
        } else {
          this.dismiss(id);
        }
      }, delay),
    );
  }
}
