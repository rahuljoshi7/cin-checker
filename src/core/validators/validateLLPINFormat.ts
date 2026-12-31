
import type { ValidationIssue } from "../../types/validation.types";

/**
 * Validates an LLPIN candidate against the provisional AAA-9999 pattern.
 *
 * This is an application-level format check only.
 * It does not establish official MCA validity.
 */
export function validateLLPINFormat(
  normalizedInput: string
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const isValidFormat = /^[A-Z]{3}-\d{4}$/.test(normalizedInput);

  if (!isValidFormat) {
    issues.push({
      code: "INVALID_LLPIN_FORMAT",
      message:
        "LLPIN must follow the provisional format of three uppercase letters, a hyphen, and four digits (AAA-9999).",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  return issues;
}
