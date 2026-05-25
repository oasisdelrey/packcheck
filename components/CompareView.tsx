"use client";

import { useState, useEffect } from "react";
import { PackageDetail } from "@/lib/types";

interface CompareViewProps {
  pkgA: PackageDetail | null;
  pkgB: PackageDetail | null;
  onSelectA: (name: string) => void;
  onSelectB: (name: string) => void;
  onBack: () => void;
}

function formatNum(n: number | null | undefined): string {
  if (n == null) return "N/A";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function formatSize(bytes: number | null | undefined): string {
  if (bytes == null) return "N/A";
  if (bytes >= 1_000_000) return (bytes / 1_000_000).toFixed(1) + " MB";
  if (bytes >= 1_000) return (bytes / 1_000).toFixed(1) + " kB";
  return bytes + " B";
}

interface CompareRowProps {
  label: string;
  valA: string | number | null | undefined;
  valB: string | number | null | undefined;
  numeric?: boolean;
  higherIsBetter?: boolean;
}

function CompareRow({
  label,
  valA,
  valB,
  numeric = false,
  higherIsBetter = true,
}: CompareRowProps) {
  const strA = valA?.toString() ?? "N/A";
  const strB = valB?.toString() ?? "N/A";

  let classA = "";
  let classB = "";

  if (numeric && valA != null && valB != null) {
    const numA = Number(valA);
    const numB = Number(valB);

    if (!isNaN(numA) && !isNaN(numB)) {
      if (numA > numB) {
        classA = higherIsBetter ? "text-green-400" : "text-red-400";
        classB = higherIsBetter ? "text-red-400" : "text-green-400";
      } else if (numB > numA) {
        classA = higherIsBetter ? "text-red-400" : "text-green-400";
        classB = higherIsBetter ? "text-green-400" : "text-red-400";
      }
    }
  }

  return (
    <div className="grid grid-cols-12 gap-2 items-center py-3 border-b border-slate-700/30 last:border-0">
      <div className="col-span-3 text-xs text-slate-500 font-medium">
        {label}
      </div>
      <div className={`col-span-4 text-sm text-right font-mono ${classA}`}>
        {strA}
      </div>
      <div className="col-span-1 text-center text-slate-600 text-xs">vs</div>
      <div className={`col-span-4 text-sm font-mono ${classB}`}>
        {strB}
      </div>
    </div>
  );
}

function PackageColumn({
  pkg,
  placeholder,
  onSearch,
  index,
}: {
  pkg: PackageDetail | null;
  placeholder: string;
  onSearch: (name: string) => void;
  index: number;
}) {
  const [query, setQuery] = useState("");

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
      {pkg ? (
        <div>
          <h3 className="font-mono font-bold text-teal-400 text-lg truncate">
            {pkg.name}
          </h3>
          {pkg.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {pkg.description}
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="text-xs text-slate-500 mb-2">{placeholder}</div>
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim()) {
                  onSearch(query.trim());
                }
              }}
              placeholder="Search package..."
              className="flex-1 bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
            <button
              onClick={() => query.trim() && onSearch(query.trim())}
              disabled={!query.trim()}
              className="text-xs px-2 py-1 rounded-lg bg-teal-600/20 text-teal-400 hover:bg-teal-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Load
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CompareView({
  pkgA,
  pkgB,
  onSelectA,
  onSelectB,
  onBack,
}: CompareViewProps) {
  const [downloadsA, setDownloadsA] = useState<number | null>(null);
  const [downloadsB, setDownloadsB] = useState<number | null>(null);
  const [sizeA, setSizeA] = useState<{ size: number; gzip: number } | null>(
    null
  );
  const [sizeB, setSizeB] = useState<{ size: number; gzip: number } | null>(
    null
  );

  useEffect(() => {
    if (pkgA) {
      fetch(`/api/downloads?name=${encodeURIComponent(pkgA.name)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => setDownloadsA(d?.total ?? null))
        .catch(() => setDownloadsA(null));
      fetch(`/api/unpack?name=${encodeURIComponent(pkgA.name)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => setSizeA(d))
        .catch(() => setSizeA(null));
    }
  }, [pkgA]);

  useEffect(() => {
    if (pkgB) {
      fetch(`/api/downloads?name=${encodeURIComponent(pkgB.name)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => setDownloadsB(d?.total ?? null))
        .catch(() => setDownloadsB(null));
      fetch(`/api/unpack?name=${encodeURIComponent(pkgB.name)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => setSizeB(d))
        .catch(() => setSizeB(null));
    }
  }, [pkgB]);

  const depCountA = pkgA ? Object.keys(pkgA.dependencies).length : 0;
  const depCountB = pkgB ? Object.keys(pkgB.dependencies).length : 0;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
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
          Back
        </button>
        <h2 className="text-lg font-semibold text-slate-300">
          Package Comparison
        </h2>
      </div>

      {/* Package columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <PackageColumn
          pkg={pkgA}
          placeholder="Select first package"
          onSearch={onSelectA}
          index={0}
        />
        <PackageColumn
          pkg={pkgB}
          placeholder="Select second package"
          onSearch={onSelectB}
          index={1}
        />
      </div>

      {/* Comparison table */}
      {pkgA && pkgB && (
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-400 mb-4">
            Metrics Comparison
          </h3>
          <CompareRow
            label="Version"
            valA={pkgA.version}
            valB={pkgB.version}
          />
          <CompareRow
            label="License"
            valA={pkgA.license}
            valB={pkgB.license}
          />
          <CompareRow
            label="Weekly Downloads"
            valA={downloadsA}
            valB={downloadsB}
            numeric
            higherIsBetter
          />
          <CompareRow
            label="Bundle Size"
            valA={sizeA ? formatSize(sizeA.size) : "N/A"}
            valB={sizeB ? formatSize(sizeB.size) : "N/A"}
          />
          <CompareRow
            label="Gzip Size"
            valA={sizeA ? formatSize(sizeA.gzip) : "N/A"}
            valB={sizeB ? formatSize(sizeB.gzip) : "N/A"}
          />
          <CompareRow
            label="Dependencies"
            valA={depCountA}
            valB={depCountB}
            numeric
            higherIsBetter={false}
          />
          <CompareRow label="Keywords" valA={pkgA.keywords.length} valB={pkgB.keywords.length} numeric />
          <CompareRow label="Maintainers" valA={pkgA.maintainers.length} valB={pkgB.maintainers.length} numeric />
          <CompareRow label="Versions Published" valA={pkgA.versions.length} valB={pkgB.versions.length} numeric />
        </div>
      )}
    </div>
  );
}
