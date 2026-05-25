"use client";

interface TrendingPackage {
  name: string;
  description: string;
}

const TRENDING: TrendingPackage[] = [
  { name: "react", description: "A declarative, efficient, and flexible JavaScript library for building user interfaces." },
  { name: "next", description: "The React Framework for Production." },
  { name: "express", description: "Fast, unopinionated, minimalist web framework for Node.js." },
  { name: "lodash", description: "Lodash modular utilities." },
  { name: "axios", description: "Promise based HTTP client for the browser and Node.js." },
  { name: "typescript", description: "TypeScript is a language for application-scale JavaScript." },
  { name: "zustand", description: "Bear necessities for state management in React." },
  { name: "tailwindcss", description: "A utility-first CSS framework for rapidly building custom user interfaces." },
  { name: "prisma", description: "Prisma is a next-generation ORM for Node.js and TypeScript." },
  { name: "zod", description: "TypeScript-first schema declaration and validation library." },
  { name: "date-fns", description: "Modern JavaScript date utility library." },
  { name: "chalk", description: "Terminal string styling done right." },
];

interface TrendingPackagesProps {
  onSelect: (name: string) => void;
}

export default function TrendingPackages({ onSelect }: TrendingPackagesProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-lg font-semibold text-slate-400 mb-4 text-center">
        Trending Packages
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {TRENDING.map((pkg) => (
          <button
            key={pkg.name}
            onClick={() => onSelect(pkg.name)}
            className="text-left bg-slate-800/50 border border-slate-700/50 rounded-lg p-3 hover:bg-slate-800 hover:border-teal-600/50 transition-all group"
          >
            <div className="text-teal-400 font-mono font-semibold text-sm group-hover:text-teal-300 transition-colors">
              {pkg.name}
            </div>
            <div className="text-xs text-slate-500 mt-1 line-clamp-2 group-hover:text-slate-400 transition-colors">
              {pkg.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
