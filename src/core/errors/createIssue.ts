
import type {
  ErrorSeverity,
  ValidationIssue,
  ValidationStage,
} from "../../types/validation.types";

import type { IssueCode } from "./issueCodes";

interface CreateIssueOptions {
  code: IssueCode;
  message: string;
  stage: ValidationStage;
  severity: ErrorSeverity;
}

/**
 * Creates a consistently structured validation issue.
 */
export function createIssue(
  options: CreateIssueOptions
): ValidationIssue {
  return {
    code: options.code,
    message: options.message,
    stage: options.stage,
    severity: options.severity,
  };
}
