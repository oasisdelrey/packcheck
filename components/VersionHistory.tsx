"use client";

interface VersionHistoryProps {
  versions: string[];
  currentVersion: string;
  timeData?: Record<string, string>;
}

function getSemverType(version: string, currentVersion: string): "major" | "minor" | "patch" | "current" {
  if (version === currentVersion) return "current";

  const vParts = version.replace(/^[^\d]*/, "").split(".").map(Number);
  const cParts = currentVersion.replace(/^[^\d]*/, "").split(".").map(Number);

  if (vParts.length < 2 || cParts.length < 2) return "patch";

  if (vParts[0] < cParts[0]) return "major";
  if (vParts[1] < cParts[1]) return "minor";
  return "patch";
}

const semverColors: Record<string, string> = {
  major: "text-orange-400 bg-orange-500/10 border-orange-600/30",
  minor: "text-blue-400 bg-blue-500/10 border-blue-600/30",
  patch: "text-green-400 bg-green-500/10 border-green-600/30",
  current: "text-teal-300 bg-teal-500/20 border-teal-600/40",
};

const semverLabels: Record<string, string> = {
  major: "major",
  minor: "minor",
  patch: "patch",
  current: "latest",
};

function getRelativeTime(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHour / 24);

    if (diffDays < 1) return "today";
    if (diffDays < 30) return `${diffDays}d ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
    return `${Math.floor(diffDays / 365)}y ago`;
  } catch {
    return dateStr;
  }
}

export default function VersionHistory({
  versions,
  currentVersion,
  timeData,
}: VersionHistoryProps) {
  if (!versions || versions.length === 0) {
    return (
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-1">
          Version History
        </h3>
        <p className="text-xs text-slate-600">No version data</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
      <h3 className="text-sm font-semibold text-slate-400 mb-4">
        Version History ({versions.length})
      </h3>
      <div className="max-h-80 overflow-y-auto space-y-1">
        {versions.map((version) => {
          const semverType = getSemverType(version, currentVersion);
          const colorClasses = semverColors[semverType];
          const timeStr = timeData?.[version] || "";
          return (
            <div
              key={version}
              className={`flex items-center justify-between py-2 px-3 rounded-lg border ${
                semverType === "current"
                  ? "bg-teal-500/5 border-teal-600/30"
                  : "bg-slate-700/20 border-slate-700/40"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-slate-200">
                  v{version}
                </span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full border ${colorClasses}`}
                >
                  {semverLabels[semverType]}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                {timeStr ? (
                  <span title={timeStr}>{getRelativeTime(timeStr)}</span>
                ) : (
                  ""
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
