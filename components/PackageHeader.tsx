"use client";

import { PackageDetail } from "@/lib/types";
import { useState } from "react";

interface PackageHeaderProps {
  pkg: PackageDetail;
  onCompare: () => void;
  onBack: () => void;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "N/A";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function PackageHeader({
  pkg,
  onCompare,
  onBack,
}: PackageHeaderProps) {
  const [copied, setCopied] = useState(false);

  const copyInstallCmd = async () => {
    try {
      await navigator.clipboard.writeText(`npm install ${pkg.name}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = `npm install ${pkg.name}`;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
      {/* Back and Compare buttons */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal-400 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to search
        </button>
        <div className="flex gap-2">
          <button
            onClick={copyInstallCmd}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-700/60 text-slate-300 hover:bg-slate-700 hover:text-teal-300 transition-all border border-slate-600/50"
          >
            {copied ? "Copied!" : "npm install"}
          </button>
          <button
            onClick={onCompare}
            className="text-xs px-3 py-1.5 rounded-lg bg-teal-600/20 text-teal-400 hover:bg-teal-600/30 transition-all border border-teal-700/40"
          >
            Compare
          </button>
        </div>
      </div>

      {/* Package name and description */}
      <h1 className="text-2xl md:text-3xl font-bold font-mono text-teal-400">
        {pkg.name}
      </h1>
      {pkg.description && (
        <p className="text-slate-400 mt-2 text-sm md:text-base leading-relaxed">
          {pkg.description}
        </p>
      )}

      {/* Metadata pills */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-700/70 text-slate-300 border border-slate-600/50">
          <span className="text-teal-400 font-semibold">v</span>
          {pkg.version}
        </span>
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-700/70 text-slate-300 border border-slate-600/50">
          <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          {pkg.license}
        </span>
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-700/70 text-slate-300 border border-slate-600/50">
          <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Updated {formatDate(pkg.updatedAt)}
        </span>
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-700/70 text-slate-300 border border-slate-600/50">
          <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Created {formatDate(pkg.createdAt)}
        </span>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-3 mt-4 text-xs">
        {pkg.homepage && (
          <a
            href={pkg.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Homepage
          </a>
        )}
        {pkg.repository && (
          <a
            href={pkg.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Repository
          </a>
        )}
        <a
          href={`https://www.npmjs.com/package/${pkg.name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          npm
        </a>
      </div>
    </div>
  );
}
