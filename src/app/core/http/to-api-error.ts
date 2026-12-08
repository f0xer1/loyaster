import { HttpErrorResponse } from '@angular/common/http';
import { type ApiError, type ApiErrorKind } from '@shared/models/api-error';

const MESSAGES: Record<ApiErrorKind, string> = {
  network: 'Cannot reach the server. Check your connection and try again.',
  unauthorized: 'Your session is not valid. Reload the page and try again.',
  forbidden: 'Your role does not allow this action.',
  'not-found': 'The requested item was not found.',
  conflict: 'The data conflicts with an existing record.',
  server: 'Something went wrong on our side. Please try again.',
};

export function toApiError(error: unknown): ApiError {
  if (!(error instanceof HttpErrorResponse)) {
    return { kind: 'server', status: 0, message: MESSAGES.server };
  }
  const kind = kindOf(error.status);
  const body = readBody(error.error);
  // Only conflict messages from the API are meant for users; others stay generic.
  const message = kind === 'conflict' && body.message ? body.message : MESSAGES[kind];
  return body.code
    ? { kind, status: error.status, message, code: body.code }
    : { kind, status: error.status, message };
}

function kindOf(status: number): ApiErrorKind {
  // 0: the browser got no response; 502-504: a proxy or gateway could not reach the API.
  if (status === 0 || status === 502 || status === 503 || status === 504) return 'network';
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not-found';
  if (status === 409 || status === 422) return 'conflict';
  return 'server';
}

function readBody(body: unknown): { code?: string; message?: string } {
  if (typeof body !== 'object' || body === null) return {};
  const { code, message } = body as Record<string, unknown>;
  return {
    ...(typeof code === 'string' ? { code } : {}),
    ...(typeof message === 'string' ? { message } : {}),
  };
}
