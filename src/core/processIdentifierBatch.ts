
import type { ValidationIssue } from "../types/validation.types";
import type { IdentifierResult } from "../types/result.types";

import { normalizeInput } from "./normalization/normalizeInput";
import { processIdentifier } from "./processIdentifier";
import { createIssue } from "./errors/createIssue";
import { ISSUE_CODES } from "./errors/issueCodes";

const MAX_BATCH_SIZE = 1000;

export interface BatchProcessingResult {
  results: IdentifierResult[];
  batchIssues: ValidationIssue[];
}

export function processIdentifierBatch(
  input: string
): BatchProcessingResult {
  const normalizedEntries = normalizeInput(input);

  if (normalizedEntries.length === 0) {
    return {
      results: [],
      batchIssues: [
        createIssue({
          code: ISSUE_CODES.EMPTY_INPUT,
          message:
            "No non-empty identifiers were provided for processing.",
          stage: "FORMAT",
          severity: "ERROR",
        }),
      ],
    };
  }

  const exceedsLimit = normalizedEntries.length > MAX_BATCH_SIZE;

  const entriesToProcess = normalizedEntries.slice(
    0,
    MAX_BATCH_SIZE
  );

  const results = entriesToProcess.map((entry) =>
    processIdentifier(entry)
  );

  const batchIssues: ValidationIssue[] = [];

  if (exceedsLimit) {
    batchIssues.push(
      createIssue({
        code: ISSUE_CODES.ENTRY_LIMIT_EXCEEDED,
        message:
          `The batch contains ${normalizedEntries.length} non-empty identifiers. ` +
          `Only the first ${MAX_BATCH_SIZE} identifiers were processed.`,
        stage: "FORMAT",
        severity: "ERROR",
      })
    );
  }

  return {
    results,
    batchIssues,
  };
}
