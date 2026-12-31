
import type { ParsedIdentifier } from "../../types/identifier.types";

/**
 * Splits raw multiline input into individual non-empty identifier entries.
 *
 * Normalization:
 * - Preserves the original input line.
 * - Trims leading and trailing whitespace.
 * - Converts the normalized value to uppercase.
 * - Preserves the original line number.
 * - Skips blank lines.
 *
 * Identifier detection and validation are handled by later modules.
 */
export function normalizeInput(
  input: string
): Omit<ParsedIdentifier, "identifierType">[] {
  const lines = input.split(/\r\n|\n|\r/);

  const normalizedEntries: Omit<
    ParsedIdentifier,
    "identifierType"
  >[] = [];

  lines.forEach((line, index) => {
    // Ignore empty lines and lines containing only whitespace.
    if (line.trim().length === 0) {
      return;
    }

    normalizedEntries.push({
      // Keep the original line exactly as entered.
      originalInput: line,

      // Normalize by trimming whitespace and converting to uppercase.
      normalizedInput: line.trim().toUpperCase(),

      // Array indexes start at zero, but line numbers start at one.
      lineNumber: index + 1,
    });
  });

  return normalizedEntries;
}
