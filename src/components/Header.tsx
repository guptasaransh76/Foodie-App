interface HeaderProps {
  client: string;
  week: number;
  totalWeeks: number;
  start: string;
  end: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Header({ client, week, totalWeeks, start, end }: HeaderProps) {
  const pct = Math.round((week / totalWeeks) * 100);

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
      <div className="max-w-[1200px] mx-auto px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-white text-xl font-bold tracking-tight">
              {client} - Reddit Campaign Dashboard
            </h1>
            <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-400/30">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Live Pilot
            </span>
          </div>
          <p className="text-slate-300 text-sm mb-3">
            Week {week} Pilot Performance &nbsp;·&nbsp; {formatDate(start)} – {formatDate(end)}
          </p>
          {/* Pilot progress bar */}
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-xs whitespace-nowrap">Week {week} of {totalWeeks}</span>
            <div className="bg-slate-700 rounded-full h-1.5 w-40">
              <div
                className="bg-blue-400 h-1.5 rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-slate-500 text-xs">{pct}% through pilot</span>
          </div>
        </div>
        <div className="text-slate-400 text-xs text-right">
          <span className="block text-slate-300 font-medium">Platform</span>
          Reddit
        </div>
      </div>
    </header>
  );
}
