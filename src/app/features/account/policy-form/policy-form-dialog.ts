import { Dialog, type DialogRef } from '@angular/cdk/dialog';
import {
  Component,
  computed,
  DestroyRef,
  effect,
  type ElementRef,
  inject,
  input,
  signal,
  type TemplateRef,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from '@core/toast/toast-service';
import { LINES_OF_BUSINESS, POLICY_STATUSES, type Policy } from '@shared/models/policy';
import { Button, FormField, Icon, IconButton, InputDirective } from '@shared/ui';
import { PoliciesStore } from '../data-access/policies-store';
import {
  createPolicyForm,
  errorMessage,
  FIELD_LABELS,
  formValueOf,
  type PolicyFormControls,
  toDraft,
} from './policy-form-model';

type FieldName = keyof PolicyFormControls;

const MONEY_FIELDS = [
  'expiringTech',
  'expiringPremium',
  'renewalToTech',
  'renewalTech',
  'premium',
] as const satisfies readonly FieldName[];

/**
 * Routed component for /policies/new and /policies/:policyId/edit. It renders nothing
 * itself: it opens a CDK dialog with the form, and closing the dialog navigates back,
 * so the dialog state is in the URL like the rest of the app.
 */
@Component({
  selector: 'app-policy-form-dialog',
  imports: [ReactiveFormsModule, Button, FormField, Icon, IconButton, InputDirective],
  templateUrl: './policy-form-dialog.html',
})
export class PolicyFormDialog {
  /** Route param of the edit route; undefined when adding. */
  readonly policyId = input<string>();

  readonly #dialog = inject(Dialog);
  readonly #store = inject(PoliciesStore);
  readonly #toasts = inject(ToastService);
  readonly #router = inject(Router);
  readonly #route = inject(ActivatedRoute);
  readonly #destroyRef = inject(DestroyRef);
  private readonly formTemplate = viewChild.required<TemplateRef<unknown>>('formTemplate');
  private readonly formElement = viewChild<ElementRef<HTMLFormElement>>('formElement');
  #ref?: DialogRef;
  #policy?: Policy;

  protected readonly form = createPolicyForm(inject(NonNullableFormBuilder));
  /** Reactive forms are not signals: this makes status changes (async checks) re-render. */
  protected readonly status = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });
  protected readonly submitted = signal(false);
  protected readonly saving = this.#store.saving;
  protected readonly editing = computed(() => this.policyId() !== undefined);
  protected readonly title = computed(() => (this.editing() ? 'Edit policy' : 'Add policy'));

  protected readonly lines = LINES_OF_BUSINESS;
  protected readonly statuses = POLICY_STATUSES;
  protected readonly moneyFields = MONEY_FIELDS;
  protected readonly labels = FIELD_LABELS;

  constructor() {
    // Opens once the policies are loaded (a reload of the edit URL starts empty).
    effect(() => {
      const state = this.#store.state();
      if (this.#ref || state.status === 'loading') return;
      untracked(() => {
        if (state.status === 'error') this.#leave();
        else this.#open();
      });
    });

    this.form.controls.status.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.#syncDates();
    });

    this.#destroyRef.onDestroy(() => this.#ref?.close());
  }

  /** Message to show under a field: only after the user has been there or tried to save. */
  protected error(name: FieldName): string | null {
    const control = this.form.controls[name];
    const visible = control.touched || control.dirty || this.submitted();
    return visible ? errorMessage(this.form, name) : null;
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.form.pending) {
      this.form.markAllAsTouched();
      this.#focusFirstInvalid();
      return;
    }
    const accountId = Number(this.#route.parent?.snapshot.paramMap.get('id'));
    this.#store
      .save(toDraft(this.form, accountId), this.#policy?.id)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: () => this.#ref?.close(),
        error: () => undefined,
      });
  }

  protected cancel(): void {
    this.#ref?.close();
  }

  #open(): void {
    const id = this.policyId();
    if (id !== undefined) {
      this.#policy = this.#store.policy(Number(id));
      if (!this.#policy) {
        this.#toasts.error(`Policy ${id} was not found.`);
        this.#leave();
        return;
      }
      this.form.reset(formValueOf(this.#policy));
    }
    this.#syncDates();

    this.#ref = this.#dialog.open(this.formTemplate(), {
      ariaLabelledBy: 'policy-form-title',
      ariaModal: true,
      // The first field, not the close button that comes first in the DOM.
      autoFocus: '#pf-lob',
      restoreFocus: true,
      backdropClass: 'app-dialog-backdrop',
      panelClass: 'policy-form-panel',
    });
    // Esc, the close button, Cancel and a successful save all end here.
    this.#ref.closed.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe(() => {
      this.#ref = undefined;
      this.#leave();
    });
  }

  /** Pending policies have no dates yet: the fields are cleared and disabled. */
  #syncDates(): void {
    const { effective, expiration, status } = this.form.controls;
    for (const control of [effective, expiration]) {
      if (status.value === 'Pending') {
        control.setValue('');
        control.disable({ emitEvent: false });
      } else {
        control.enable({ emitEvent: false });
      }
    }
    this.form.updateValueAndValidity();
  }

  #focusFirstInvalid(): void {
    // After the error messages render, so the invalid field is announced with its message.
    setTimeout(() => {
      this.formElement()
        ?.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    });
  }

  #leave(): void {
    void this.#router.navigate(['.'], { relativeTo: this.#route.parent });
  }
}
