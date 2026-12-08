import { type SectionLink } from '@core/navigation/section-link';
import { type IconName } from '@shared/ui/icon/icons';

export interface NavLink {
  readonly path: string;
  readonly extras?: SectionLink;
  readonly section: string;
}

export interface NavItem {
  readonly label: string;
  readonly icon: IconName;
  readonly link?: NavLink;
}
