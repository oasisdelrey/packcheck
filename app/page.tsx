"use client";

import { useState, useCallback } from "react";
import {
  PackageSearchResult,
  PackageDetail,
  DownloadsInfo,
  GitHubInfo,
  SizeInfo,
} from "@/lib/types";
import {
  searchPackages,
  getPackageDetail,
  getDownloads,
  estimateSize,
  getGitHubInfo,
} from "@/lib/api";
import SearchBar from "@/components/SearchBar";
import SearchResults from "@/components/SearchResults";
import TrendingPackages from "@/components/TrendingPackages";
import PackageHeader from "@/components/PackageHeader";
import StatsGrid from "@/components/StatsGrid";
import DownloadChart from "@/components/DownloadChart";
import DependencyTree from "@/components/DependencyTree";
import Maintainers from "@/components/Maintainers";
import VersionHistory from "@/components/VersionHistory";
import CompareView from "@/components/CompareView";

type View = "search" | "detail" | "compare";

export default function Home() {
  const [view, setView] = useState<View>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PackageSearchResult[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<PackageDetail | null>(
    null
  );
  const [downloads, setDownloads] = useState<DownloadsInfo | null>(null);
  const [gitHubInfo, setGitHubInfo] = useState<GitHubInfo | null>(null);
  const [sizeInfo, setSizeInfo] = useState<SizeInfo | null>(null);
  const [comparePkgA, setComparePkgA] = useState<PackageDetail | null>(null);
  const [comparePkgB, setComparePkgB] = useState<PackageDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (q: string) => {
    setSearchQuery(q);
    setLoading(true);
    setError(null);
    try {
      const results = await searchPackages(q);
      setSearchResults(results);
      setView("search");
    } catch (err: any) {
      setError(err.message || "Search failed");
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSelectPackage = useCallback(async (name: string) => {
    setView("detail");
    setDetailLoading(true);
    setError(null);
    setSelectedPackage(null);
    setDownloads(null);
    setGitHubInfo(null);
    setSizeInfo(null);

    try {
      const [pkg, dl, size, gh] = await Promise.all([
        getPackageDetail(name),
        getDownloads(name).catch(() => null),
        estimateSize(name).catch(() => null),
        getGitHubInfo(name).catch(() => null),
      ]);
      setSelectedPackage(pkg);
      setDownloads(dl);
      setSizeInfo(size);
      setGitHubInfo(gh);
    } catch (err: any) {
      setError(err.message || "Failed to load package details");
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const handleCompare = useCallback(() => {
    setView("compare");
  }, []);

  const handleBackToSearch = useCallback(() => {
    setView("search");
    setSelectedPackage(null);
    setDownloads(null);
    setGitHubInfo(null);
    setSizeInfo(null);
    setError(null);
  }, []);

  const handleBackFromCompare = useCallback(() => {
    if (selectedPackage) {
      setView("detail");
    } else {
      setView("search");
    }
    setComparePkgA(null);
    setComparePkgB(null);
    setError(null);
  }, [selectedPackage]);

  const handleSearchMaintainer = useCallback(async (name: string) => {
    await handleSearch(`maintainer:${name}`);
  }, [handleSearch]);

  const handleSelectCompareA = useCallback(
    async (name: string) => {
      try {
        const pkg = await getPackageDetail(name);
        setComparePkgA(pkg);
      } catch {
        setError("Failed to load package");
      }
    },
    []
  );

  const handleSelectCompareB = useCallback(
    async (name: string) => {
      try {
        const pkg = await getPackageDetail(name);
        setComparePkgB(pkg);
      } catch {
        setError("Failed to load package");
      }
    },
    []
  );

  return (
    <main className="min-h-screen">
      {/* Fixed header bar */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => {
              setView("search");
              setSearchResults([]);
              setSearchQuery("");
              setSelectedPackage(null);
              setError(null);
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-sm font-bold text-slate-200 group-hover:text-teal-400 transition-colors">
              PackCheck
            </span>
          </button>

          {view !== "search" && selectedPackage && (
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs text-slate-500">Viewing:</span>
              <span className="text-xs font-mono text-teal-400 truncate max-w-[200px]">
                {selectedPackage.name}
              </span>
            </div>
          )}

          <nav className="flex items-center gap-3 text-xs text-slate-500">
            {view === "detail" && selectedPackage && (
              <button
                onClick={handleCompare}
                className="px-3 py-1.5 rounded-lg bg-teal-600/20 text-teal-400 hover:bg-teal-600/30 transition-all border border-teal-700/30"
              >
                Compare
              </button>
            )}
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* SEARCH VIEW */}
        {view === "search" && (
          <div className="space-y-8">
            <div className="text-center pt-12 md:pt-20">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-100">
                  PackCheck
                </h1>
              </div>
              <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
                Search, analyze, and compare npm packages. View dependency trees,
                download statistics, and bundle size estimates.
              </p>

              <div className="max-w-xl mx-auto">
                <SearchBar onSearch={handleSearch} loading={loading} large />
              </div>
            </div>

            {error && (
              <div className="max-w-3xl mx-auto bg-red-900/20 border border-red-800/40 rounded-lg p-4 text-center">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {searchQuery && !loading && searchResults.length > 0 && (
              <SearchResults
                results={searchResults}
                query={searchQuery}
                loading={false}
                onSelect={handleSelectPackage}
              />
            )}

            {loading && (
              <SearchResults
                results={[]}
                query={searchQuery}
                loading={true}
                onSelect={() => {}}
              />
            )}

            {!searchQuery && !loading && (
              <TrendingPackages onSelect={handleSelectPackage} />
            )}
          </div>
        )}

        {/* DETAIL VIEW */}
        {view === "detail" && (
          <div className="space-y-6">
            {/* Error state */}
            {error && !detailLoading && !selectedPackage && (
              <div className="text-center py-20">
                <div className="text-slate-500 text-5xl mb-4">!</div>
                <h3 className="text-xl font-semibold text-slate-400 mb-2">
                  {error === "Package not found"
                    ? "Package not found"
                    : "Something went wrong"}
                </h3>
                <p className="text-slate-500 text-sm mb-6">{error}</p>
                <button
                  onClick={handleBackToSearch}
                  className="text-sm px-4 py-2 rounded-lg bg-teal-600/20 text-teal-400 hover:bg-teal-600/30 transition-all"
                >
                  Back to search
                </button>
              </div>
            )}

            {/* Detail loading */}
            {detailLoading && (
              <div className="space-y-6 animate-pulse">
                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
                  <div className="skeleton h-4 w-24 mb-4" />
                  <div className="skeleton h-8 w-64 mb-3" />
                  <div className="skeleton h-4 w-full mb-2" />
                  <div className="skeleton h-4 w-3/4 mb-4" />
                  <div className="flex gap-2">
                    <div className="skeleton h-6 w-20" />
                    <div className="skeleton h-6 w-24" />
                    <div className="skeleton h-6 w-28" />
                    <div className="skeleton h-6 w-28" />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="skeleton h-24 rounded-xl" />
                  ))}
                </div>
                <div className="skeleton h-64 rounded-xl" />
              </div>
            )}

            {/* Package detail content */}
            {!detailLoading && selectedPackage && (
              <>
                <PackageHeader
                  pkg={selectedPackage}
                  onCompare={handleCompare}
                  onBack={handleBackToSearch}
                />

                <StatsGrid
                  weeklyDownloads={downloads?.total ?? null}
                  githubStars={gitHubInfo?.stars ?? null}
                  bundleSize={sizeInfo?.size ?? null}
                  bundleGzip={sizeInfo?.gzip ?? null}
                  depCount={Object.keys(selectedPackage.dependencies).length}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <DownloadChart
                    daily={downloads?.daily || []}
                    total={downloads?.total || 0}
                  />
                  <DependencyTree
                    deps={selectedPackage.dependencies}
                    devDeps={selectedPackage.devDependencies}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Maintainers
                    maintainers={selectedPackage.maintainers}
                    onSearchMaintainer={handleSearchMaintainer}
                  />
                  <VersionHistory
                    versions={selectedPackage.versions}
                    currentVersion={selectedPackage.version}
                  />
                </div>

                {/* README preview */}
                {selectedPackage.readme && (
                  <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-slate-400 mb-3">
                      README Preview
                    </h3>
                    <div className="text-sm text-slate-400 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                      {selectedPackage.readme}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* COMPARE VIEW */}
        {view === "compare" && (
          <CompareView
            pkgA={comparePkgA}
            pkgB={comparePkgB}
            onSelectA={handleSelectCompareA}
            onSelectB={handleSelectCompareB}
            onBack={handleBackFromCompare}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 mt-12 py-6 text-center text-xs text-slate-600">
        <p>
          PackCheck — Data from{" "}
          <a
            href="https://registry.npmjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-500"
          >
            npm registry
          </a>{" "}
          and{" "}
          <a
            href="https://bundlephobia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-500"
          >
            Bundlephobia
          </a>
        </p>
      </footer>
    </main>
  );
}
