"use client";

import { useState, useEffect } from "react";

interface DepNode {
  name: string;
  version: string;
  dependencies?: DepNode[];
}

interface DependencyTreeProps {
  deps: Record<string, string>;
  devDeps?: Record<string, string>;
}

function DepItem({
  node,
  level,
  isDev,
}: {
  node: DepNode;
  level: number;
  isDev: boolean;
}) {
  const [expanded, setExpanded] = useState(level < 1);
  const [children, setChildren] = useState<DepNode[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (expanded && children === null && level < 2) {
      setLoading(true);
      fetch(`/api/package?name=${encodeURIComponent(node.name)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.dependencies) {
            const childNodes: DepNode[] = Object.entries(
              data.dependencies as Record<string, string>
            ).map(([name, version]) => ({ name, version }));
            setChildren(childNodes);
          } else {
            setChildren([]);
          }
        })
        .catch(() => setChildren([]))
        .finally(() => setLoading(false));
    }
  }, [expanded, children, node.name, level]);

  const hasChildren =
    level < 2 && (children === null || children.length > 0);

  return (
    <li>
      <div
        className={`flex items-center gap-2 py-1 px-2 rounded hover:bg-slate-700/40 transition-colors ${
          isDev ? "opacity-70" : ""
        }`}
      >
        {level < 2 ? (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0 w-4"
          >
            {loading ? (
              <div className="w-3 h-3 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-3 h-3 transition-transform ${
                  expanded ? "rotate-90" : ""
                }`}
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
            )}
          </button>
        ) : (
          <span className="w-4 flex-shrink-0" />
        )}
        <span
          className={`font-mono text-sm ${
            isDev ? "text-slate-500" : "text-teal-400"
          }`}
        >
          {node.name}
        </span>
        <span className="text-xs text-slate-500 font-mono">
          @{node.version || "*"}
        </span>
        {isDev && (
          <span className="text-[10px] uppercase tracking-wider text-slate-600 bg-slate-700/50 px-1.5 py-0.5 rounded">
            dev
          </span>
        )}
      </div>

      {/* Sub-deps */}
      {expanded && children && children.length > 0 && (
        <ul className="ml-4 border-l border-slate-700/50 pl-2">
          {children.map((child) => (
            <DepItem
              key={child.name}
              node={child}
              level={level + 1}
              isDev={false}
            />
          ))}
        </ul>
      )}
      {expanded && children && children.length === 0 && level >= 1 && (
        <div className="ml-6 text-xs text-slate-600 py-1 italic">
          No sub-dependencies
        </div>
      )}
    </li>
  );
}

export default function DependencyTree({
  deps,
  devDeps,
}: DependencyTreeProps) {
  const depCount = Object.keys(deps).length;
  const devDepCount = devDeps ? Object.keys(devDeps).length : 0;
  const total = depCount + devDepCount;

  if (total === 0) {
    return (
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-1">
          Dependencies
        </h3>
        <p className="text-xs text-slate-600">No dependencies</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-sm font-semibold text-slate-400">
          Dependencies
        </h3>
        <span className="text-xs bg-teal-600/20 text-teal-400 px-2 py-0.5 rounded-full">
          {depCount} prod
        </span>
        {devDepCount > 0 && (
          <span className="text-xs bg-slate-700/50 text-slate-400 px-2 py-0.5 rounded-full">
            {devDepCount} dev
          </span>
        )}
        <span className="text-xs text-slate-600">{total} total</span>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-1">
        {/* Production deps */}
        {depCount > 0 && (
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-600 mb-2 px-2">
              Production
            </div>
            <ul className="space-y-0.5">
              {Object.entries(deps).map(([name, version]) => (
                <DepItem
                  key={name}
                  node={{ name, version }}
                  level={0}
                  isDev={false}
                />
              ))}
            </ul>
          </div>
        )}

        {/* Dev deps */}
        {devDeps && devDepCount > 0 && (
          <div className="mt-4">
            <div className="text-[11px] uppercase tracking-wider text-slate-600 mb-2 px-2">
              Dev Dependencies
            </div>
            <ul className="space-y-0.5">
              {Object.entries(devDeps).map(([name, version]) => (
                <DepItem
                  key={name}
                  node={{ name, version }}
                  level={0}
                  isDev={true}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
