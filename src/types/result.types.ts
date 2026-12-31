import type { ParsedIdentifier } from "./identifier.types";

import type {
  ValidationStatus,
  ValidationIssue,
  ValidationPipelineStatus,
  VerificationResult,
} from "./validation.types";

import type { CINDecodedData } from "./decoding.types";

export interface BaseValidationResult extends ParsedIdentifier {
  status: ValidationStatus;

  issues: ValidationIssue[];

  errors: ValidationIssue[];

  warnings: ValidationIssue[];

  pipeline: ValidationPipelineStatus;

  verification: VerificationResult;
}

export interface CINValidationResult extends BaseValidationResult {
  identifierType: "CIN";
  decodedData?: CINDecodedData;
}

export interface LLPINValidationResult extends BaseValidationResult {
  identifierType: "LLPIN";
}

export interface UnknownValidationResult extends BaseValidationResult {
  identifierType: "UNKNOWN";
}

export type IdentifierResult =
  | CINValidationResult
  | LLPINValidationResult
  | UnknownValidationResult;