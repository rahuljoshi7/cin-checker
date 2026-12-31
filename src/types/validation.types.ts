export type ValidationStatus =
  | "VALID"
  | "INVALID"
  | "UNSUPPORTED";

export type ValidationStage =
  | "FORMAT"
  | "STRUCTURAL";

export type ErrorSeverity =
  | "ERROR"
  | "WARNING";

export interface ValidationIssue {
  code: string;
  message: string;
  stage: ValidationStage;
  severity: ErrorSeverity;
}

export type StageStatus =
  | "PASS"
  | "FAIL"
  | "UNSUPPORTED"
  | "NOT_RUN";

export type VerificationStatus =
  | "NOT_CHECKED"
  | "VERIFIED"
  | "NOT_FOUND"
  | "UNAVAILABLE"
  | "INCONCLUSIVE";

export interface ValidationPipelineStatus {
  format: StageStatus;
  structural: StageStatus;
}

export interface VerificationResult {
  status: VerificationStatus;
  checkedAt?: string;
  source?: string;
  message?: string;
}