
import {
  AlertCircle,
  AlertTriangle,
} from "lucide-react";

import type { ValidationIssue } from "../../types/validation.types";

interface IssueListProps {
  issues: ValidationIssue[];
  title?: string;
}

function IssueList({
  issues,
  title = "Validation Issues",
}: IssueListProps) {
  if (issues.length === 0) {
    return null;
  }

  return (
    <section className="mt-5 border-t border-slate-100 pt-5">
      <h5 className="mb-4 text-sm font-bold text-slate-900">
        {title}
      </h5>

      <div className="space-y-3">
        {issues.map((issue, index) => {
          const isError = issue.severity === "ERROR";

          const Icon = isError ? AlertCircle : AlertTriangle;

          const styles = isError
            ? {
                container: "border-red-200 bg-red-50",
                icon: "text-red-600",
                heading: "text-red-800",
                message: "text-red-700",
                badge: "bg-red-100 text-red-700",
              }
            : {
                container: "border-amber-200 bg-amber-50",
                icon: "text-amber-600",
                heading: "text-amber-800",
                message: "text-amber-700",
                badge: "bg-amber-100 text-amber-700",
              };

          return (
            <div
              key={`${issue.code}-${index}`}
              className={`rounded-xl border p-4 ${styles.container}`}
            >
              <div className="flex items-start gap-3">
                <Icon
                  size={19}
                  className={`mt-0.5 shrink-0 ${styles.icon}`}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={`text-sm font-semibold ${styles.heading}`}>
                      {isError ? "Validation Error" : "Reference Warning"}
                    </p>

                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${styles.badge}`}
                    >
                      {issue.severity}
                    </span>
                  </div>

                  <p className={`mt-2 text-sm leading-6 ${styles.message}`}>
                    {issue.message}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-md bg-white/70 px-2 py-1 text-[11px] font-medium text-slate-600">
                      Code: {issue.code}
                    </span>

                    <span className="rounded-md bg-white/70 px-2 py-1 text-[11px] font-medium text-slate-600">
                      Stage: {issue.stage}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default IssueList;
