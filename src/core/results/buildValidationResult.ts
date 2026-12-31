
import type { ParsedIdentifier } from "../../types/identifier.types";

import type {
  ValidationIssue,
  ValidationPipelineStatus,
} from "../../types/validation.types";

import type {
  CINDecodedData,
} from "../../types/decoding.types";

import type {
  IdentifierResult,
} from "../../types/result.types";

interface BuildValidationResultOptions {
  identifier: ParsedIdentifier;
  issues: ValidationIssue[];
  pipeline: ValidationPipelineStatus;
  decodedData?: CINDecodedData;
}

/**
 * Builds a standardized validation result.
 *
 * Status precedence:
 * 1. INVALID if any issue has ERROR severity.
 * 2. UNSUPPORTED if structural validation reports UNSUPPORTED.
 * 3. VALID otherwise.
 *
 * MCA verification is not performed by this application.
 */
export function buildValidationResult(
  options: BuildValidationResultOptions
): IdentifierResult {
  const { identifier, issues, pipeline, decodedData } = options;

  const errors = issues.filter(
    (issue) => issue.severity === "ERROR"
  );

  const warnings = issues.filter(
    (issue) => issue.severity === "WARNING"
  );

  let status: "VALID" | "INVALID" | "UNSUPPORTED";

  if (errors.length > 0) {
    status = "INVALID";
  } else if (pipeline.structural === "UNSUPPORTED") {
    status = "UNSUPPORTED";
  } else {
    status = "VALID";
  }

  const commonResult = {
    ...identifier,
    status,
    issues: [...issues],
    errors,
    warnings,
    pipeline: { ...pipeline },
    verification: {
      status: "NOT_CHECKED" as const,
      message: "MCA registry verification has not been performed.",
    },
  };

  if (identifier.identifierType === "CIN") {
    return {
      ...commonResult,
      identifierType: "CIN",
      ...(decodedData ? { decodedData } : {}),
    };
  }

  if (identifier.identifierType === "LLPIN") {
    return {
      ...commonResult,
      identifierType: "LLPIN",
    };
  }

  return {
    ...commonResult,
    identifierType: "UNKNOWN",
  };
}
