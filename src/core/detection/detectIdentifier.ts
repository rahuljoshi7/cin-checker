
import type { IdentifierType } from "../../types/identifier.types";

/**
 * Detects the candidate identifier type using its normalized length.
 *
 * 21 characters = CIN candidate
 * 8 characters  = LLPIN candidate
 * Other lengths = UNKNOWN
 *
 * This function does not validate the identifier's format.
 */
export function detectIdentifier(
  normalizedInput: string
): IdentifierType {
  if (normalizedInput.length === 21) {
    return "CIN";
  }

  if (normalizedInput.length === 8) {
    return "LLPIN";
  }

  return "UNKNOWN";
}
