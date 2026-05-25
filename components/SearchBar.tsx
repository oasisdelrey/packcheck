"use client";

import { useState, FormEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading?: boolean;
  initialQuery?: string;
  large?: boolean;
}

export default function SearchBar({
  onSearch,
  loading,
  initialQuery = "",
  large = false,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className={`relative flex items-center ${large ? "max-w-2xl mx-auto" : "max-w-xl"}`}>
        <div className="absolute left-4 text-slate-400 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={large ? "w-6 h-6" : "w-5 h-5"}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search npm packages..."
          className={`w-full bg-slate-800 border border-slate-700 rounded-xl pl-12 ${
            large ? "py-4 text-lg" : "py-2.5 text-base"
          } pr-12 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all`}
        />
        <div className="absolute right-3">
          {loading ? (
            <div className="w-5 h-5 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <button
              type="submit"
              disabled={!query.trim()}
              className="text-slate-400 hover:text-teal-400 disabled:text-slate-600 disabled:cursor-not-allowed transition-colors p-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={large ? "w-6 h-6" : "w-5 h-5"}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
