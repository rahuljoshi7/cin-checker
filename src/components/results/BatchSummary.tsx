
import {
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  AlertTriangle,
} from "lucide-react";

import type { IdentifierResult } from "../../types/result.types";
import type { ValidationIssue } from "../../types/validation.types";

interface BatchSummaryProps {
  results: IdentifierResult[];
  batchIssues: ValidationIssue[];
}

function BatchSummary({
  results,
  batchIssues,
}: BatchSummaryProps) {
  const total = results.length;

  const valid = results.filter(
    (result) => result.status === "VALID"
  ).length;

  const invalid = results.filter(
    (result) => result.status === "INVALID"
  ).length;

  const unsupported = results.filter(
    (result) => result.status === "UNSUPPORTED"
  ).length;

  const warningCount =
    results.reduce(
      (count, result) => count + result.warnings.length,
      0
    ) +
    batchIssues.filter(
      (issue) => issue.severity === "WARNING"
    ).length;

  const summaryCards = [
    {
      title: "Total Identifiers",
      value: total,
      icon: FileText,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Valid",
      value: valid,
      icon: CheckCircle2,
      color: "text-emerald-600",
      background: "bg-emerald-50",
    },
    {
      title: "Invalid",
      value: invalid,
      icon: XCircle,
      color: "text-red-600",
      background: "bg-red-50",
    },
    {
      title: "Unsupported",
      value: unsupported,
      icon: AlertCircle,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Warnings",
      value: warningCount,
      icon: AlertTriangle,
      color: "text-orange-600",
      background: "bg-orange-50",
    },
  ];

  return (
    <section className="mt-8">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-slate-900">
          Batch Summary
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Overview of your identifier validation results.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">
                  {card.title}
                </span>

                <div className={`rounded-lg p-2 ${card.background} ${card.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-slate-900">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          <strong>Verification notice:</strong> These results
          represent format and structural validation only.
          MCA registry verification has not been performed.
        </p>
      </div>
    </section>
  );
}

export default BatchSummary;
