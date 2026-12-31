
import type { ParsedIdentifier } from "../types/identifier.types";
import type {
  ValidationIssue,
  ValidationPipelineStatus,
} from "../types/validation.types";
import type { IdentifierResult } from "../types/result.types";

import { detectIdentifier } from "./detection/detectIdentifier";
import { parseCIN } from "./parsing/parseCIN";
import { validateCINFormat } from "./validators/validateCINFormat";
import { validateLLPINFormat } from "./validators/validateLLPINFormat";
import { validateCINStructure } from "./validators/validateCINStructure";
import { decodeCIN } from "./decoders/decodeCIN";
import { createIssue } from "./errors/createIssue";
import { ISSUE_CODES } from "./errors/issueCodes";
import { buildValidationResult } from "./results/buildValidationResult";

/**
 * Processes one normalized identifier through the validation pipeline.
 *
 * Detection is based on normalized input length.
 * Format errors prevent later CIN structural validation and decoding.
 * Warnings do not prevent later processing.
 */
export function processIdentifier(
  input: Omit<ParsedIdentifier, "identifierType">
): IdentifierResult {
  const identifierType = detectIdentifier(input.normalizedInput);

  const identifier: ParsedIdentifier = {
    ...input,
    identifierType,
  };

  const issues: ValidationIssue[] = [];

  const pipeline: ValidationPipelineStatus = {
    format: "NOT_RUN",
    structural: "NOT_RUN",
  };

  // Handle unrecognized identifier candidates.
  if (identifierType === "UNKNOWN") {
    issues.push(
      createIssue({
        code: ISSUE_CODES.UNKNOWN_IDENTIFIER_TYPE,
        message:
          "The input does not match the expected candidate length for a CIN or LLPIN.",
        stage: "FORMAT",
        severity: "ERROR",
      })
    );

    return buildValidationResult({
      identifier,
      issues,
      pipeline,
    });
  }

  // Handle LLPIN candidates.
  if (identifierType === "LLPIN") {
    const formatIssues = validateLLPINFormat(
      identifier.normalizedInput
    );

    issues.push(...formatIssues);

    pipeline.format = formatIssues.some(
      (issue) => issue.severity === "ERROR"
    )
      ? "FAIL"
      : "PASS";

    return buildValidationResult({
      identifier,
      issues,
      pipeline,
    });
  }

  // Handle CIN candidates.
  const formatIssues = validateCINFormat(
    identifier.normalizedInput
  );

  issues.push(...formatIssues);

  const hasFormatErrors = formatIssues.some(
    (issue) => issue.severity === "ERROR"
  );

  pipeline.format = hasFormatErrors ? "FAIL" : "PASS";

  // Stop CIN processing when its format is invalid.
  if (hasFormatErrors) {
    return buildValidationResult({
      identifier,
      issues,
      pipeline,
    });
  }

  const parsedCIN = parseCIN(identifier.normalizedInput);

  // Defensive guard. A 21-character candidate should parse.
  if (parsedCIN === null) {
    return buildValidationResult({
      identifier,
      issues,
      pipeline,
    });
  }

  // Run structural checks when format validation succeeds.
  const structuralIssues = validateCINStructure(parsedCIN);

  issues.push(...structuralIssues);

  pipeline.structural = "PASS";

  // Decode the CIN after successful format validation.
  const decodedData = decodeCIN(parsedCIN);

  return buildValidationResult({
    identifier,
    issues,
    pipeline,
    ...(decodedData ? { decodedData } : {}),
  });
}
