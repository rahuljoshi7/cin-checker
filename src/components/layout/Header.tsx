
import { ShieldCheck } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              CIN Checker
            </h1>
            <p className="text-xs text-slate-500">
              Company Identification Number Validator
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-flex">
            <span className="mr-2 h-2 w-2 self-center rounded-full bg-emerald-500" />
            Validation Engine Ready
          </span>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
          >
            <FaGithub size={19} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
