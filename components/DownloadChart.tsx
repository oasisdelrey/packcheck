"use client";

interface DownloadChartProps {
  daily: { day: string; downloads: number }[];
  total: number;
}

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function formatDateLabel(day: string): string {
  // day is YYYY-MM-DD
  const parts = day.split("-");
  if (parts.length < 3) return day;
  return `${parts[1]}/${parts[2]}`;
}

export default function DownloadChart({
  daily,
  total,
}: DownloadChartProps) {
  if (!daily || daily.length === 0) {
    return (
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-1">
          Weekly Downloads
        </h3>
        <p className="text-xs text-slate-600">Download data unavailable</p>
      </div>
    );
  }

  const maxDl = Math.max(...daily.map((d) => d.downloads), 1);

  // Y-axis labels
  const yLabels = [0, 0.25, 0.5, 0.75, 1].map((f) =>
    formatNum(Math.round(maxDl * f))
  );

  // Show every Nth label on x-axis
  const labelInterval = Math.max(1, Math.floor(daily.length / 7));

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-400">
          Daily Downloads (30 days)
        </h3>
        <span className="text-teal-400 font-bold text-lg">
          {formatNum(total)}
        </span>
      </div>

      <div className="flex gap-3">
        {/* Y-axis labels */}
        <div className="flex flex-col justify-between text-[10px] text-slate-600 pr-2 py-0.5 min-w-[40px] text-right">
          {yLabels.reverse().map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>

        {/* Chart area */}
        <div className="flex-1">
          <div className="flex items-end gap-[2px] h-40">
            {daily.map((d) => {
              const heightPct = maxDl > 0 ? (d.downloads / maxDl) * 100 : 0;
              return (
                <div key={d.day} className="relative group flex-1 flex flex-col justify-end">
                  <div
                    style={{ height: `${Math.max(heightPct, 0.5)}%` }}
                    className="w-full bg-teal-500/60 hover:bg-teal-400 transition-all rounded-t cursor-pointer min-h-[2px]"
                  />
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10">
                    <div className="bg-slate-800 text-xs text-slate-200 px-2 py-1 rounded border border-slate-600 whitespace-nowrap shadow-lg">
                      <div className="font-semibold">{d.day}</div>
                      <div className="text-teal-400">
                        {d.downloads.toLocaleString()} downloads
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* X-axis labels */}
          <div className="flex mt-2 text-[10px] text-slate-600">
            {daily.map((d, i) => {
              const show = i % labelInterval === 0 || i === daily.length - 1;
              return (
                <div key={d.day} className="flex-1 text-center">
                  {show ? formatDateLabel(d.day) : ""}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
        <div className="w-3 h-3 rounded bg-teal-500/60" />
        <span>Daily downloads</span>
      </div>
    </div>
  );
}
