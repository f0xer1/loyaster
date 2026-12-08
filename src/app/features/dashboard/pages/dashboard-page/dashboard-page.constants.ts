import { type LoadState } from '@shared/models/load-state';

export const LOADING = { status: 'loading' } as const satisfies LoadState<never>;
