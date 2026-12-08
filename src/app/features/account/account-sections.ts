import { type Account } from '@shared/models/account';
import { formatFileSize } from '@shared/utils/format';
import { type DetailsSection } from './ui/details-nav';

/** Navigation inside "Decision support"; only Winnability has content in this demo. */
const DECISION_SUPPORT = [
  { id: 'winnability', label: 'Winnability' },
  { id: 'exposure-review', label: 'Exposure Review & Suggested Coverage' },
  { id: 'strategy', label: 'Portfolio Strategy Alignment' },
  { id: 'broker-analytics', label: 'Broker Analytics' },
] as const;

/**
 * Sections of the "Account Details" accordion. The risk and document lists come with the
 * account from the API, so their counts are the number of items it returns.
 */
export function detailsSections(account: Account): DetailsSection[] {
  return [
    { id: 'decision-support', label: 'Decision support', items: DECISION_SUPPORT },
    {
      id: 'risk',
      label: 'Risk assessment',
      items: account.risks.map((risk, index) => ({
        id: `risk-${index}`,
        label: `${risk.label} (${risk.level})`,
      })),
    },
    {
      id: 'documents',
      label: 'Documents and compliance',
      items: account.documents.map((document, index) => ({
        id: `document-${index}`,
        label: `${document.name}, ${formatFileSize(document.size)}`,
      })),
    },
  ];
}
