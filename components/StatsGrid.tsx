"use client";

interface StatsGridProps {
  weeklyDownloads: number | null;
  githubStars: number | null;
  bundleSize: number | null;
  bundleGzip: number | null;
  depCount: number;
}

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function formatSize(bytes: number): string {
  if (bytes >= 1_000_000) return (bytes / 1_000_000).toFixed(1) + " MB";
  if (bytes >= 1_000) return (bytes / 1_000).toFixed(1) + " kB";
  return bytes + " B";
}

export default function StatsGrid({
  weeklyDownloads,
  githubStars,
  bundleSize,
  bundleGzip,
  depCount,
}: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        label="Weekly Downloads"
        value={weeklyDownloads !== null ? formatNum(weeklyDownloads) : "N/A"}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        }
        accent={weeklyDownloads !== null ? "teal" : "slate"}
      />
      <StatCard
        label="GitHub Stars"
        value={githubStars !== null ? formatNum(githubStars) : "N/A"}
        icon={
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
          </svg>
        }
        accent={githubStars !== null ? "yellow" : "slate"}
      />
      <StatCard
        label="Bundle Size"
        value={bundleSize !== null ? formatSize(bundleSize) : "N/A"}
        subValue={bundleGzip !== null ? `gzip: ${formatSize(bundleGzip)}` : undefined}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        }
        accent={bundleSize !== null ? "purple" : "slate"}
      />
      <StatCard
        label="Dependencies"
        value={depCount > 0 ? depCount.toString() : "0"}
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        }
        accent="blue"
      />
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon: React.ReactNode;
  accent: "teal" | "yellow" | "purple" | "blue" | "slate";
}

const accentMap: Record<string, { icon: string; border: string }> = {
  teal: { icon: "text-teal-400", border: "border-teal-500/30" },
  yellow: { icon: "text-yellow-400", border: "border-yellow-500/30" },
  purple: { icon: "text-purple-400", border: "border-purple-500/30" },
  blue: { icon: "text-blue-400", border: "border-blue-500/30" },
  slate: { icon: "text-slate-400", border: "border-slate-600/30" },
};

function StatCard({ label, value, subValue, icon, accent }: StatCardProps) {
  const colors = accentMap[accent] || accentMap.slate;
  return (
    <div
      className={`bg-slate-800/40 border ${colors.border} rounded-xl p-4 transition-all hover:bg-slate-800/60`}
    >
      <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
        <span className={colors.icon}>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="text-xl md:text-2xl font-bold text-slate-100">
        {value}
      </div>
      {subValue && (
        <div className="text-xs text-slate-500 mt-1">{subValue}</div>
      )}
    </div>
  );
}
