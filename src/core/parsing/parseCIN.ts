
/**
 * Represents the six raw segments extracted from a CIN candidate.
 *
 * All fields remain strings because parsing does not perform
 * character validation or convert values.
 */
export interface ParsedCINSegments {
  listingIndicator: string;
  industryCode: string;
  stateCode: string;
  incorporationYear: string;
  companyTypeCode: string;
  registrationNumber: string;
}

/**
 * Extracts the six segments from a 21-character CIN candidate.
 *
 * Returns null when the input is not exactly 21 characters.
 *
 * This function only parses the input. It does not validate
 * character formats or check reference data.
 */
export function parseCIN(
  normalizedInput: string
): ParsedCINSegments | null {
  if (normalizedInput.length !== 21) {
    return null;
  }

  return {
    listingIndicator: normalizedInput.slice(0, 1),
    industryCode: normalizedInput.slice(1, 6),
    stateCode: normalizedInput.slice(6, 8),
    incorporationYear: normalizedInput.slice(8, 12),
    companyTypeCode: normalizedInput.slice(12, 15),
    registrationNumber: normalizedInput.slice(15, 21),
  };
}
