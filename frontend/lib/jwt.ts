export type DecodedJwt = {
  sub?: string;
  email?: string;
  exp?: number;
  [key: string]: unknown;
};

export function decodeJwt(token: string): DecodedJwt {
  // This is a client-side decode without signature verification.
  // We only use it to display/shape the user session in Phase 1.
  const parts = token.split('.');
  if (parts.length < 2) return {};

  const payload = parts[1];
  const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(normalized.length + (4 - (normalized.length % 4)) % 4, '=');

  const json = atob(padded);
  return JSON.parse(json) as DecodedJwt;
}

