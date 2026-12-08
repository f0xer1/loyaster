import { type ComplianceItem } from '@shared/models/account';
import { type WinnabilityReport } from '@shared/models/winnability';
import { type DetailsSection } from './ui/details-nav';

/** Navigation inside "Decision support"; only Winnability has content in this demo. */
const DECISION_SUPPORT = [
  { id: 'winnability', label: 'Winnability' },
  { id: 'exposure-review', label: 'Exposure Review & Suggested Coverage' },
  { id: 'strategy', label: 'Portfolio Strategy Alignment' },
  { id: 'broker-analytics', label: 'Broker Analytics' },
] as const;

/**
 * Sections of the "Account Details" accordion. Risk items are the winnability factors
 * and document items are the compliance checks, so every count comes from the API.
 * Risk items are null while the report loads.
 */
export function detailsSections(
  report: WinnabilityReport | undefined,
  compliance: readonly ComplianceItem[],
): DetailsSection[] {
  return [
    { id: 'decision-support', label: 'Decision support', items: DECISION_SUPPORT },
    {
      id: 'risk',
      label: 'Risk assessment',
      items:
        report?.factors.map((factor, index) => ({ id: `factor-${index}`, label: factor.name })) ??
        null,
    },
    {
      id: 'documents',
      label: 'Documents and compliance',
      items: compliance.map((item, index) => ({ id: `compliance-${index}`, label: item.label })),
    },
  ];
}
