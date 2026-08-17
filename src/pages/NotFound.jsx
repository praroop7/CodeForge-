import { Link } from "react-router-dom";
import { Home, ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
            <SearchX className="h-10 w-10 text-emerald-400" />
          </div>
        </div>

        <h1 className="text-6xl font-bold text-white tracking-tight">404</h1>
        <p className="text-xl font-semibold text-white mt-3">
          Page not found
        </p>
        <p className="text-slate-400 mt-2 text-sm">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg px-6 py-2.5 transition-colors"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold border border-slate-700 text-slate-200 hover:text-white hover:border-slate-600 rounded-lg px-6 py-2.5 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}