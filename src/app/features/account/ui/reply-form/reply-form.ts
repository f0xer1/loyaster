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
import { MAX_REPLY_LENGTH } from './reply-form.constants';

@Component({
  selector: 'app-reply-form',
  imports: [ReactiveFormsModule, Button, Icon, InputDirective],
  templateUrl: './reply-form.html',
})
export class ReplyForm {
  readonly fieldId = input.required<string>();
  readonly recipient = input.required<string>();
  readonly sending = input(false);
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
