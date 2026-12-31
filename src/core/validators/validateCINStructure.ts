
import type { ValidationIssue } from "../../types/validation.types";

import type { ParsedCINSegments } from "../parsing/parseCIN";

import { stateCodes } from "../../reference-data/stateCodes";
import { historicalStateCodes } from "../../reference-data/historicalStateCodes";
import { companyTypes } from "../../reference-data/companyTypes";
import { nicCodes } from "../../reference-data/nicCodes";
import { nic2004Codes } from "../../reference-data/nic2004Codes";

/**
 * Validates CIN reference information without making unsupported
 * assumptions about incomplete or unconfirmed reference datasets.
 *
 * Current policy:
 * - NIC 2004 and NIC 2008 datasets are incomplete.
 * - State-code data is incomplete.
 * - Company-type entries document usage, not guaranteed current MCA allocation.
 *
 * Consequently, unconfirmed references produce WARNING issues.
 * A reference is only UNSUPPORTED when authoritative, applicable,
 * sufficiently complete reference data positively establishes that fact.
 */
export function validateCINStructure(
  parsedCIN: ParsedCINSegments
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // 1. NIC reference handling.
  // Do not select NIC 2004 or NIC 2008 based on incorporation year.
  // Presence in either dataset does not establish the applicable edition.
  const nicReferenceFound =
    nicCodes.some((entry) => entry.code === parsedCIN.industryCode) ||
    nic2004Codes.some((entry) => entry.code === parsedCIN.industryCode);

  issues.push({
    code: "NIC_REFERENCE_NOT_CONFIRMED",
    message: nicReferenceFound
      ? "The NIC code appears in an available reference dataset, but the applicable NIC edition and classification mapping have not been confirmed."
      : "The applicable NIC reference data is incomplete or unavailable. The industry code cannot currently be confirmed.",
    stage: "STRUCTURAL",
    severity: "WARNING",
  });

  // 2. State reference handling.
  const currentStateEntry = stateCodes.find(
    (entry) => entry.code === parsedCIN.stateCode
  );

  const historicalStateEntry = historicalStateCodes.find(
    (entry) => entry.code === parsedCIN.stateCode
  );

  if (currentStateEntry) {
    issues.push({
      code: "STATE_REFERENCE_NOT_CONFIRMED",
      message:
        "The state code is documented in the available reference data, but its current MCA allocation has not been independently confirmed.",
      stage: "STRUCTURAL",
      severity: "WARNING",
    });
  } else if (historicalStateEntry) {
    issues.push({
      code: "STATE_REFERENCE_NOT_CONFIRMED",
      message:
        "The state code appears in historical reference data. Its current MCA allocation is not confirmed.",
      stage: "STRUCTURAL",
      severity: "WARNING",
    });
  } else {
    issues.push({
      code: "STATE_REFERENCE_NOT_CONFIRMED",
      message:
        "The state code is not present in the available incomplete CIN state reference data. It cannot currently be confirmed as unsupported.",
      stage: "STRUCTURAL",
      severity: "WARNING",
    });
  }

  // 3. Company-type reference handling.
  const companyTypeEntry = companyTypes.find(
    (entry) => entry.code === parsedCIN.companyTypeCode
  );

  issues.push({
    code: "COMPANY_TYPE_REFERENCE_NOT_CONFIRMED",
    message: companyTypeEntry
      ? "This company-type code has documented CIN usage, but its current MCA allocation has not been independently confirmed."
      : "The company-type code is not present in the available documented reference entries. Its current MCA allocation cannot be confirmed.",
    stage: "STRUCTURAL",
    severity: "WARNING",
  });

  return issues;
}
