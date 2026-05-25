"use client";

import { PackageSearchResult } from "@/lib/types";

interface SearchResultsProps {
  results: PackageSearchResult[];
  query: string;
  loading: boolean;
  onSelect: (name: string) => void;
}

function SkeletonCard() {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 animate-pulse">
      <div className="skeleton h-6 w-48 mb-3" />
      <div className="skeleton h-4 w-full mb-2" />
      <div className="skeleton h-4 w-3/4 mb-4" />
      <div className="flex gap-3 mb-3">
        <div className="skeleton h-5 w-16" />
        <div className="skeleton h-5 w-20" />
        <div className="skeleton h-5 w-24" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-5 w-14" />
        <div className="skeleton h-5 w-14" />
        <div className="skeleton h-5 w-14" />
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 1) return "today";
    if (diffDays < 30) return `${diffDays}d ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
    return `${Math.floor(diffDays / 365)}y ago`;
  } catch {
    return dateStr;
  }
}

export default function SearchResults({
  results,
  query,
  loading,
  onSelect,
}: SearchResultsProps) {
  if (loading) {
    return (
      <div className="w-full max-w-3xl mx-auto space-y-4 mt-6">
        {[...Array(5)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (query && results.length === 0) {
    return (
      <div className="text-center mt-12 py-12 px-4">
        <div className="text-slate-500 text-5xl mb-4">&#128270;</div>
        <h3 className="text-xl font-semibold text-slate-400 mb-2">
          No packages found
        </h3>
        <p className="text-slate-500">
          No results for &ldquo;<span className="text-slate-300">{query}</span>&rdquo;
        </p>
        <p className="text-slate-600 text-sm mt-2">
          Try different keywords or check the spelling
        </p>
      </div>
    );
  }

  if (results.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 space-y-3">
      <div className="text-sm text-slate-500 mb-2">
        {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;
        <span className="text-slate-400">{query}</span>&rdquo;
      </div>
      {results.map((pkg) => (
        <button
          key={pkg.name}
          onClick={() => onSelect(pkg.name)}
          className="w-full text-left bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:bg-slate-800 hover:border-teal-600/40 transition-all group cursor-pointer"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold text-teal-400 group-hover:text-teal-300 transition-colors font-mono truncate">
                {pkg.name}
              </h3>
              {pkg.description && (
                <p className="text-sm text-slate-400 mt-1 line-clamp-2 group-hover:text-slate-300 transition-colors">
                  {pkg.description}
                </p>
              )}
            </div>
            <div className="flex-shrink-0 text-right">
              <span className="inline-block bg-slate-700/80 text-teal-300 text-xs font-mono px-2 py-0.5 rounded">
                v{pkg.version}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {pkg.score}
            </span>
            <span className="text-slate-600">|</span>
            <span>by {pkg.publisher}</span>
            {pkg.date && (
              <>
                <span className="text-slate-600">|</span>
                <span>updated {formatDate(pkg.date)}</span>
              </>
            )}
          </div>

          {pkg.keywords && pkg.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {pkg.keywords.slice(0, 6).map((kw) => (
                <span
                  key={kw}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-400"
                >
                  {kw}
                </span>
              ))}
              {pkg.keywords.length > 6 && (
                <span className="text-[11px] text-slate-600">
                  +{pkg.keywords.length - 6}
                </span>
              )}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
