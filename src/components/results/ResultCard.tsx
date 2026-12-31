
import DecodedDetails from "./DecodedDetails";
import IssueList from "./IssueList";

import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
} from "lucide-react";

import type { IdentifierResult } from "../../types/result.types";
import type {
  ValidationStatus,
  StageStatus,
} from "../../types/validation.types";

interface ResultCardProps {
  result: IdentifierResult;
}

const statusConfig: Record<
  ValidationStatus,
  {
    label: string;
    className: string;
    icon: typeof CheckCircle2;
  }
> = {
  VALID: {
    label: "Valid",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  INVALID: {
    label: "Invalid",
    className: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
  UNSUPPORTED: {
    label: "Unsupported",
    className: "bg-amber-50 text-amber-700 border-amber-200",
    icon: AlertCircle,
  },
};

const stageConfig: Record<StageStatus, string> = {
  PASS: "bg-emerald-50 text-emerald-700",
  FAIL: "bg-red-50 text-red-700",
  UNSUPPORTED: "bg-amber-50 text-amber-700",
  NOT_RUN: "bg-slate-100 text-slate-500",
};

function ResultCard({ result }: ResultCardProps) {
  const status = statusConfig[result.status];
  const StatusIcon = status.icon;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
            <FileText size={20} />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Line {result.lineNumber} · {result.identifierType}
            </p>

            <h4 className="mt-1 break-all font-mono text-sm font-semibold text-slate-900">
              {result.originalInput}
            </h4>

            {result.originalInput !== result.normalizedInput && (
              <p className="mt-1 break-all text-xs text-slate-500">
                Normalized: {result.normalizedInput}
              </p>
            )}
          </div>
        </div>

        {/* Validation Status */}
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}
        >
          <StatusIcon size={15} />
          {status.label}
        </span>
      </div>

      {/* Validation Pipeline */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Validation Pipeline
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              Format Validation
            </p>

            <span
              className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${stageConfig[result.pipeline.format]}`}
            >
              {result.pipeline.format.replace("_", " ")}
            </span>
          </div>

          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              Structural Validation
            </p>

            <span
              className={`mt-2 inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${stageConfig[result.pipeline.structural]}`}
            >
              {result.pipeline.structural.replace("_", " ")}
            </span>
          </div>
        </div>
      </div>

      {/* Decoded CIN Details */}
      {result.identifierType === "CIN" && result.decodedData && (
        <DecodedDetails data={result.decodedData} />
      )}
<IssueList issues={result.issues} />
      {/* Issue Counts */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        <span className="font-medium text-red-600">
          {result.errors.length} error(s)
        </span>

        <span className="font-medium text-amber-600">
          {result.warnings.length} warning(s)
        </span>

        <span className="font-medium text-slate-500">
          MCA: {result.verification.status.replace("_", " ")}
        </span>
      </div>
    </article>
  );
}

export default ResultCard;
