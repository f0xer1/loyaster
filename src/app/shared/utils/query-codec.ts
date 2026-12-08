export interface QueryCodec<T> {
  parse(raw: string | null | undefined): T;
  format(value: T): string | null;
}

export const textParam: QueryCodec<string> = {
  parse: (raw) => (raw ?? '').trim(),
  format: (value) => value.trim() || null,
};

export function choiceParam<T extends string>(allowed: readonly T[], fallback: T): QueryCodec<T> {
  return {
    parse: (raw) => allowed.find((value) => value === raw) ?? fallback,
    format: (value) => (value === fallback ? null : value),
  };
}

export function listParam<T extends string>(
  isAllowed: (value: string) => value is T,
): QueryCodec<readonly T[]> {
  return {
    parse: (raw) => [...new Set((raw ?? '').split(','))].filter(isAllowed),
    format: (values) => (values.length ? values.join(',') : null),
  };
}
