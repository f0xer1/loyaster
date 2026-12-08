import {
  afterNextRender,
  Component,
  computed,
  type ElementRef,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button, Icon, InputDirective } from '@shared/ui';

export const MAX_REPLY_LENGTH = 2000;

/**
 * Inline reply under a message. Keeps the text while the reply is sent and after a
 * failure, so the user can retry without typing it again.
 */
@Component({
  selector: 'app-reply-form',
  imports: [ReactiveFormsModule, Button, Icon, InputDirective],
  template: `
    <form
      class="grid gap-2 rounded-sm border border-line bg-surface p-3"
      novalidate
      [formGroup]="form"
      [attr.aria-busy]="sending()"
      (ngSubmit)="submit()"
    >
      <label [for]="fieldId()" class="text-xs text-fg-secondary">
        Reply to {{ recipient() }}
      </label>
      <textarea
        #field
        uiInput
        rows="3"
        class="h-auto! resize-y py-2"
        [id]="fieldId()"
        [formControl]="text"
        [attr.aria-invalid]="!!error()"
        [attr.aria-describedby]="error() ? fieldId() + '-error' : null"
        (keydown.escape)="cancelled.emit()"
      ></textarea>
      @if (error(); as message) {
        <p [id]="fieldId() + '-error'" class="text-xs text-danger-fg">{{ message }}</p>
      }
      @if (failure(); as message) {
        <p role="alert" class="flex items-start gap-2 text-xs text-danger-fg">
          <ui-icon name="alert" [size]="14" class="mt-px" />
          {{ message }} Your text is kept; try again.
        </p>
      }
      <div class="flex justify-end gap-2">
        <button
          type="button"
          uiButton
          variant="ghost"
          size="sm"
          [disabled]="sending()"
          (click)="cancelled.emit()"
        >
          Cancel
        </button>
        <button type="submit" uiButton size="sm" [disabled]="sending()">
          {{ sending() ? 'Sending…' : 'Send reply' }}
        </button>
      </div>
    </form>
  `,
})
export class ReplyForm {
  readonly fieldId = input.required<string>();
  readonly recipient = input.required<string>();
  readonly sending = input(false);
  /** Why the last attempt failed, from the server. */
  readonly failure = input<string | null>(null);
  readonly send = output<string>();
  readonly cancelled = output();

  protected readonly text = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.pattern(/\S/),
      Validators.maxLength(MAX_REPLY_LENGTH),
    ],
  });
  protected readonly form = new FormGroup({ text: this.text });
  readonly #value = toSignal(this.text.valueChanges, { initialValue: '' });
  readonly #submitted = signal(false);
  private readonly field = viewChild.required<ElementRef<HTMLTextAreaElement>>('field');

  /** Shown after the first submit, then live while the user fixes it. */
  protected readonly error = computed(() => {
    this.#value();
    if (!this.#submitted()) return null;
    const errors = this.text.errors;
    if (errors?.['required'] || errors?.['pattern']) return 'Write a reply first.';
    if (errors?.['maxlength']) return `Keep the reply under ${MAX_REPLY_LENGTH} characters.`;
    return null;
  });

  constructor() {
    afterNextRender(() => {
      this.field().nativeElement.focus();
    });
  }

  protected submit(): void {
    this.#submitted.set(true);
    if (this.text.invalid) {
      this.field().nativeElement.focus();
      return;
    }
    this.send.emit(this.text.value.trim());
  }
}
