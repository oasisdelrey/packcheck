"use client";

interface Maintainer {
  name: string;
  email: string;
}

interface MaintainersProps {
  maintainers: Maintainer[];
  onSearchMaintainer: (name: string) => void;
}

function stringToColor(str: string): string {
  const colors = [
    "bg-teal-600",
    "bg-blue-600",
    "bg-purple-600",
    "bg-amber-600",
    "bg-rose-600",
    "bg-cyan-600",
    "bg-lime-600",
    "bg-pink-600",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export default function Maintainers({
  maintainers,
  onSearchMaintainer,
}: MaintainersProps) {
  if (!maintainers || maintainers.length === 0) {
    return (
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-1">
          Maintainers
        </h3>
        <p className="text-xs text-slate-600">No maintainer info</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
      <h3 className="text-sm font-semibold text-slate-400 mb-4">
        Maintainers ({maintainers.length})
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {maintainers.map((m) => (
          <div
            key={m.name}
            className="flex items-center gap-3 bg-slate-700/30 rounded-lg p-3 border border-slate-700/40"
          >
            <div
              className={`w-10 h-10 rounded-full ${stringToColor(
                m.name
              )} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}
            >
              {m.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <button
                onClick={() => onSearchMaintainer(m.name)}
                className="text-sm font-medium text-slate-200 hover:text-teal-400 transition-colors truncate block w-full text-left"
              >
                {m.name}
              </button>
              {m.email && (
                <div className="text-xs text-slate-500 truncate mt-0.5">
                  {m.email}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
