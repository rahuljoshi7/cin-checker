
/**
 * Represents the raw segments extracted from an LLPIN candidate.
 *
 * Parsing does not validate whether the prefix, separator,
 * or suffix follows the provisional LLPIN format.
 */
export interface ParsedLLPINSements {
  normalizedInput: string;
  prefix: string;
  separator: string;
  suffix: string;
}

/**
 * Extracts the raw segments from an 8-character LLPIN candidate.
 *
 * Returns null if the input is not exactly 8 characters.
 *
 * This function does not validate the provisional AAA-9999 pattern.
 */
export function parseLLPIN(
  normalizedInput: string
): ParsedLLPINSements | null {
  if (normalizedInput.length !== 8) {
    return null;
  }

  return {
    normalizedInput,
    prefix: normalizedInput.slice(0, 3),
    separator: normalizedInput.slice(3, 4),
    suffix: normalizedInput.slice(4, 8),
  };
}
