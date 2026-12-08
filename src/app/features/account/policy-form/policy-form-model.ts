import {
  type AbstractControl,
  type FormControl,
  type FormGroup,
  type NonNullableFormBuilder,
  type ValidationErrors,
  type ValidatorFn,
  Validators,
} from '@angular/forms';
import {
  LINES_OF_BUSINESS,
  type Policy,
  type PolicyDraft,
  type PolicyStatus,
} from '@shared/models/policy';

export const POLICY_NO_PATTERN = /^[A-Za-z0-9-]{6,14}$/;

export interface PolicyFormControls {
  lob: FormControl<string>;
  policyNo: FormControl<string>;
  status: FormControl<PolicyStatus>;
  effective: FormControl<string>;
  expiration: FormControl<string>;
  expiringTech: FormControl<number | null>;
  expiringPremium: FormControl<number | null>;
  renewalToTech: FormControl<number | null>;
  renewalTech: FormControl<number | null>;
  premium: FormControl<number | null>;
  lossRatio: FormControl<number | null>;
}

export type PolicyForm = FormGroup<PolicyFormControls>;

export const FIELD_LABELS: Record<keyof PolicyFormControls, string> = {
  lob: 'Line of business',
  policyNo: 'Policy number',
  status: 'Status',
  effective: 'Effective date',
  expiration: 'Expiration date',
  expiringTech: 'Expiring tech',
  expiringPremium: 'Expiring premium',
  renewalToTech: 'Renewal to tech',
  renewalTech: 'Renewal tech',
  premium: 'Renewal premium',
  lossRatio: 'Loss ratio, %',
};

/** Dates are required only for active policies; a pending one has none yet. */
export const datesRequiredWhenActive: ValidatorFn = (group: AbstractControl) => {
  const { status, effective, expiration } = (group as PolicyForm).getRawValue();
  if (status !== 'Active') return null;
  return effective && expiration ? null : { datesRequired: true };
};

export const expirationAfterEffective: ValidatorFn = (
  group: AbstractControl,
): ValidationErrors | null => {
  const { effective, expiration } = (group as PolicyForm).getRawValue();
  // ISO dates compare correctly as strings.
  return effective && expiration && expiration <= effective
    ? { expirationAfterEffective: true }
    : null;
};

export type PolicyFormValue = ReturnType<PolicyForm['getRawValue']>;

/** Form values for a new policy, or for editing an existing one. */
export function formValueOf(policy?: Policy): PolicyFormValue {
  return {
    lob: policy?.lob ?? LINES_OF_BUSINESS[0],
    policyNo: policy?.policyNo ?? '',
    status: policy?.status ?? 'Active',
    effective: policy?.effective ?? '',
    expiration: policy?.expiration ?? '',
    expiringTech: policy?.expiringTech ?? 0,
    expiringPremium: policy?.expiringPremium ?? 0,
    renewalToTech: policy?.renewalToTech ?? 0,
    renewalTech: policy?.renewalTech ?? 0,
    premium: policy?.premium ?? null,
    lossRatio: policy?.lossRatio ?? null,
  };
}

export function createPolicyForm(fb: NonNullableFormBuilder): PolicyForm {
  const initial = formValueOf();
  const money = (value: number | null) => fb.control(value, [Validators.min(0)]);
  return fb.group(
    {
      lob: fb.control(initial.lob, Validators.required),
      policyNo: fb.control(initial.policyNo, [
        Validators.required,
        Validators.pattern(POLICY_NO_PATTERN),
      ]),
      status: fb.control<PolicyStatus>(initial.status, Validators.required),
      effective: fb.control(initial.effective),
      expiration: fb.control(initial.expiration),
      expiringTech: money(initial.expiringTech),
      expiringPremium: money(initial.expiringPremium),
      renewalToTech: money(initial.renewalToTech),
      renewalTech: money(initial.renewalTech),
      premium: fb.control(initial.premium, [Validators.required, Validators.min(1)]),
      lossRatio: fb.control(initial.lossRatio, [Validators.min(0), Validators.max(100)]),
    },
    { validators: [datesRequiredWhenActive, expirationAfterEffective] },
  );
}

export function normalizePolicyNo(value: string): string {
  return value.trim().toUpperCase();
}

export function toDraft(form: PolicyForm, accountId: number): PolicyDraft {
  const value = form.getRawValue();
  const active = value.status === 'Active';
  return {
    accountId,
    lob: value.lob,
    policyNo: normalizePolicyNo(value.policyNo),
    status: value.status,
    effective: active && value.effective ? value.effective : null,
    expiration: active && value.expiration ? value.expiration : null,
    expiringTech: value.expiringTech ?? 0,
    expiringPremium: value.expiringPremium ?? 0,
    renewalToTech: value.renewalToTech ?? 0,
    renewalTech: value.renewalTech ?? 0,
    premium: value.premium ?? 0,
    lossRatio: value.lossRatio,
  };
}

/** First message for a control, or null. Group errors are attached to the date fields. */
export function errorMessage(form: PolicyForm, name: keyof PolicyFormControls): string | null {
  const control = form.controls[name];
  const errors = control.errors;
  const label = FIELD_LABELS[name];
  if (errors?.['required']) return `${label} is required.`;
  if (errors?.['pattern']) return 'Use 6–14 characters: A–Z, 0–9 or hyphen.';
  if (errors?.['notUnique']) return 'This policy number is already in use.';
  if (errors?.['uniqueCheckFailed']) return 'Could not verify the number. Try again.';
  if (errors?.['min']) return `Must be at least ${(errors['min'] as { min: number }).min}.`;
  if (errors?.['max']) return `Must be at most ${(errors['max'] as { max: number }).max}.`;
  if (name === 'effective' || name === 'expiration') {
    if (form.errors?.['datesRequired'] && !control.value) return `${label} is required.`;
    if (name === 'expiration' && form.errors?.['expirationAfterEffective']) {
      return 'Expiration must be after the effective date.';
    }
  }
  return null;
}
