
import type { ReactNode } from "react";
import Header from "./Header";

interface PageLayoutProps {
  children: ReactNode;
}

function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center sm:px-6">
          <p className="text-sm font-semibold text-slate-700">
            CIN Checker
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Corporate Identifier Format Validation & Decoding
          </p>

          <p className="mt-3 text-xs leading-5 text-slate-400">
            This application performs format and structural validation.
            MCA registry verification is not currently performed.
          </p>

          <p className="mt-3 text-xs text-slate-400">
            © {new Date().getFullYear()} CIN Checker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default PageLayout;
