import { type Account } from '@shared/models/account';
import { formatFileSize } from '@shared/utils/format';
import { type DetailsSection } from '../components/details-nav/details-nav.model';

const DECISION_SUPPORT = [
  { id: 'winnability', label: 'Winnability' },
  { id: 'exposure-review', label: 'Exposure Review & Suggested Coverage' },
  { id: 'strategy', label: 'Portfolio Strategy Alignment' },
  { id: 'broker-analytics', label: 'Broker Analytics' },
] as const;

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
