// Common type definitions

export type ValidationResult =
  | { ok: true }
  | { ok: false; reason: string };
