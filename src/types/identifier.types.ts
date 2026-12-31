export type IdentifierType = "CIN" | "LLPIN" | "UNKNOWN";

export interface ParsedIdentifier {
  originalInput: string;
  normalizedInput: string;
  lineNumber: number;
  identifierType: IdentifierType;
}