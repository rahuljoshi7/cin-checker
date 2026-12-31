
import PageLayout from "./components/layout/PageLayout";

function App() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-12 text-center">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
            CIN & LLPIN Validation Tool
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Validate company identifiers
            <span className="block text-blue-600">
              with confidence.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Validate CIN and LLPIN formats, with structured
            decoding of Corporate Identification Numbers
            through reliable validation checks.
          </p>
        </div>
      </section>

      {/* Validation Workspace */}
      <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-900">
            Validation workspace
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Your identifier input and validation results will
            appear here.
          </p>

          <div className="mt-8 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-10">
            <p className="font-medium text-slate-600">
              Input component coming in Step 2
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default App;
