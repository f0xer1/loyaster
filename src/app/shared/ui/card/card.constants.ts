import { type CardTone } from './card.model';

export const TONES: Record<CardTone, string> = {
  default: 'border border-line bg-surface',
  raised: 'bg-surface-raised',
  attention: 'border border-warning bg-surface',
  highlight: 'border-2 border-primary bg-surface',
};
