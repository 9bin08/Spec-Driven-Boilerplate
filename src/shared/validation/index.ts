import type { ValidationResult } from "../model";

// Validation utility functions
// Example validation functions following the ValidationResult pattern

export function checkIsNameValid(name: string): ValidationResult {
  if (name.length === 0) {
    return { ok: false, reason: "Name cannot be empty." };
  }
  if (name.length >= 20) {
    return {
      ok: false,
      reason: "Name cannot be longer than 20 characters.",
    };
  }
  return { ok: true };
}

export function checkIsAgeValid(age: number): ValidationResult {
  if (!Number.isInteger(age)) {
    return { ok: false, reason: "Age must be an integer." };
  }
  if (age < 18) {
    return { ok: false, reason: "Age must be 18 or older." };
  }
  if (age > 99) {
    return { ok: false, reason: "Age must be 99 or younger." };
  }
  return { ok: true };
}
