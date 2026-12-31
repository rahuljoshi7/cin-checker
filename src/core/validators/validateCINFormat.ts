
import type { ValidationIssue } from "../../types/validation.types";
import { parseCIN } from "../parsing/parseCIN";

/**
 * Validates the character formats of a CIN candidate.
 *
 * Checks:
 * - Total length
 * - Listing indicator
 * - Industry code
 * - State code
 * - Incorporation year
 * - Company type code
 * - Registration number
 *
 * Future incorporation years produce warnings.
 * Reference-data validation is handled separately.
 */
export function validateCINFormat(
  normalizedInput: string
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // Parse the CIN candidate. The parser returns null if length is not 21.
  const parsedCIN = parseCIN(normalizedInput);

  if (parsedCIN === null) {
    issues.push({
      code: "INVALID_CIN_LENGTH",
      message: "CIN must contain exactly 21 characters.",
      stage: "FORMAT",
      severity: "ERROR",
    });

    return issues;
  }

  // 1. Validate listing indicator.
  if (!/^[LU]$/.test(parsedCIN.listingIndicator)) {
    issues.push({
      code: "INVALID_LISTING_CODE",
      message: "Listing indicator must be either L or U.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  // 2. Validate five-digit industry code.
  if (!/^\d{5}$/.test(parsedCIN.industryCode)) {
    issues.push({
      code: "INVALID_INDUSTRY_FORMAT",
      message: "Industry code must contain exactly five digits.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  // 3. Validate two-letter state code.
  if (!/^[A-Z]{2}$/.test(parsedCIN.stateCode)) {
    issues.push({
      code: "INVALID_STATE_FORMAT",
      message: "State code must contain exactly two uppercase letters.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  // 4. Validate incorporation year format and value.
  if (!/^\d{4}$/.test(parsedCIN.incorporationYear)) {
    issues.push({
      code: "INVALID_YEAR_FORMAT",
      message: "Incorporation year must contain exactly four digits.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  } else {
    const incorporationYear = Number(parsedCIN.incorporationYear);

    if (incorporationYear === 0) {
      issues.push({
        code: "INVALID_YEAR_VALUE",
        message: "Incorporation year must be greater than zero.",
        stage: "FORMAT",
        severity: "ERROR",
      });
    } else {
      const currentYear = new Date().getFullYear();

      if (incorporationYear > currentYear) {
        issues.push({
          code: "FUTURE_INCORPORATION_YEAR",
          message: "Incorporation year is in the future.",
          stage: "FORMAT",
          severity: "WARNING",
        });
      }
    }
  }

  // 5. Validate three-letter company type code.
  if (!/^[A-Z]{3}$/.test(parsedCIN.companyTypeCode)) {
    issues.push({
      code: "INVALID_COMPANY_TYPE_FORMAT",
      message: "Company type code must contain exactly three uppercase letters.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  // 6. Validate six-digit registration number.
  if (!/^\d{6}$/.test(parsedCIN.registrationNumber)) {
    issues.push({
      code: "INVALID_REGISTRATION_FORMAT",
      message: "Registration number must contain exactly six digits.",
      stage: "FORMAT",
      severity: "ERROR",
    });
  }

  return issues;
}
