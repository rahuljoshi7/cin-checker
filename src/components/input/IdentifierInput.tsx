
import { useState } from "react";
import { FileText, Trash2, ArrowRight } from "lucide-react";

interface IdentifierInputProps {
  onValidate: (input: string) => void;
}

const MAX_ENTRIES = 1000;

function IdentifierInput({ onValidate }: IdentifierInputProps) {
  const [input, setInput] = useState("");

  const entries = input
    .split(/\r\n|\n|\r/)
    .filter((line) => line.trim().length > 0);

  const handleClear = () => {
    setInput("");
  };

  const handleValidate = () => {
    if (entries.length === 0) return;
    onValidate(input);
  };

  const exceedsLimit = entries.length > MAX_ENTRIES;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          <FileText size={22} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Enter company identifiers
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Enter one CIN or LLPIN per line. Multiple identifiers
            can be processed together.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="identifier-input"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          CIN / LLPIN input
        </label>

        <textarea
          id="identifier-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={"Example:\nU74999MH2020PTC123456\nAAA-1234"}
          spellCheck={false}
          className="min-h-48 w-full resize-y rounded-xl border border-slate-300 bg-white p-4 font-mono text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500">
            {input.length} characters · {entries.length} non-empty entries
          </span>

          <span className={exceedsLimit ? "font-semibold text-red-600" : "text-slate-500"}>
            Maximum {MAX_ENTRIES} entries
          </span>
        </div>

        {exceedsLimit && (
          <p className="mt-2 text-sm text-red-600">
            You have exceeded the maximum entry limit. Remove some
            entries before validating.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={handleClear}
          disabled={input.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 size={16} />
          Clear
        </button>

        <button
          type="button"
          onClick={handleValidate}
          disabled={entries.length === 0 || exceedsLimit}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Validate identifiers
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

export default IdentifierInput;
