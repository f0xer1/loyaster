import { type DetailsSection } from './ui/details-nav';

export const DETAILS_SECTIONS: readonly DetailsSection[] = [
  {
    id: 'decision-support',
    label: 'Decision support',
    count: 4,
    items: [
      { id: 'winnability', label: 'Winnability' },
      { id: 'exposure-review', label: 'Exposure Review & Suggested Coverage' },
      { id: 'strategy', label: 'Portfolio Strategy Alignment' },
      { id: 'broker-analytics', label: 'Broker Analytics' },
    ],
  },
  { id: 'risk', label: 'Risk assessment', count: 6, items: [] },
  { id: 'documents', label: 'Documents and compliance', count: 2, items: [] },
];
