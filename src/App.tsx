
import { useState } from "react";
import { ClipboardCheck } from "lucide-react";

import PageLayout from "./components/layout/PageLayout";
import IdentifierInput from "./components/input/IdentifierInput";
import BatchSummary from "./components/results/BatchSummary";
import ResultCard from "./components/results/ResultCard";
import IssueList from "./components/results/IssueList";

import {
  processIdentifierBatch,
  type BatchProcessingResult,
} from "./core/processIdentifierBatch";

function App() {
  const [batchResult, setBatchResult] =
    useState<BatchProcessingResult | null>(null);

  const handleValidate = (input: string) => {
    const result = processIdentifierBatch(input);
    setBatchResult(result);

    console.log("CIN Checker - Validation Complete:", result);
  };

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-10 text-center sm:py-14">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 sm:text-sm">
            CIN & LLPIN Validation Tool
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Validate company identifiers
            <span className="mt-1 block text-blue-600">
              with confidence.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Validate and decode Indian Corporate Identification
            Numbers and LLP Identification Numbers through
            structured format checks.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <div className="mx-auto w-full max-w-5xl">
        <IdentifierInput onValidate={handleValidate} />

        {batchResult && (
          <div className="mt-8 space-y-8">
            {/* Batch Summary */}
            <BatchSummary
              results={batchResult.results}
              batchIssues={batchResult.batchIssues}
            />

            {/* Batch-level Issues */}
            {batchResult.batchIssues.length > 0 && (
              <IssueList
                title="Batch Processing Issues"
                issues={batchResult.batchIssues}
              />
            )}

            {/* Individual Results */}
            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Individual Validation Results
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Detailed validation results for each submitted identifier.
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                  <ClipboardCheck size={16} />
                  {batchResult.results.length} Processed
                </div>
              </div>

              {batchResult.results.length > 0 ? (
                <div className="space-y-4">
                  {batchResult.results.map((result) => (
                    <ResultCard
                      key={`${result.lineNumber}-${result.normalizedInput}`}
                      result={result}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <p className="font-semibold text-slate-700">
                    No identifiers were processed.
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Please provide at least one non-empty identifier.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default App;
