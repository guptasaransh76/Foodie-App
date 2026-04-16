import InfoTooltip from './InfoTooltip';

interface NarrativeEntry {
  narrative: string;
  status: string;
  count: number;
}

interface SearchEntry {
  query: string;
  threadsRanking: number;
}

interface NarrativeSectionProps {
  narrativeCoverage: NarrativeEntry[];
  searchPresence: SearchEntry[];
}

const statusStyles: Record<string, { pill: string; dot: string; label: string }> = {
  Covered: {
    pill: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dot: 'bg-emerald-500',
    label: 'Answered in the thread',
  },
  Emerging: {
    pill: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-500',
    label: 'Partially addressed. The main credibility gap remaining.',
  },
  'Not covered': {
    pill: 'bg-rose-50 text-rose-600 border border-rose-200',
    dot: 'bg-rose-500',
    label: 'Unaddressed. If this stays unanswered, trust may improve but plateau.',
  },
};

export default function NarrativeSection({
  narrativeCoverage,
  searchPresence,
}: NarrativeSectionProps) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10 border-t border-stone-200">
      <div className="mb-8">
        <h2 className="text-slate-900 text-2xl font-bold">What Users Find Today</h2>
        <p className="text-slate-500 text-sm mt-1">
          If a skeptical user searches for FoodieClub on Reddit right now, what do they encounter?
        </p>
      </div>

      {/* Narrative Coverage - full width */}
      <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 mb-6">
        <h3 className="text-slate-900 font-semibold mb-1 flex items-center">
          Are the Key Doubts Being Addressed?
          <InfoTooltip text="These are the four questions a skeptical user typically asks before trusting an app like FoodieClub. Green means we have a credible answer in the thread already. Amber means it's started but needs reinforcement. Red means it's on our roadmap for the next threads." />
        </h3>
        <p className="text-slate-400 text-xs mb-5">
          The questions every potential user asks - and whether the thread answers them
        </p>
        <div className="space-y-3">
          {narrativeCoverage.map((row) => {
            const style = statusStyles[row.status] ?? statusStyles['Not covered'];
            return (
              <div
                key={row.narrative}
                className="flex items-center justify-between gap-4 py-3 border-b border-stone-100 last:border-0"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${style.dot}`} />
                  <span className="text-slate-800 font-medium text-sm">{row.narrative}</span>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-slate-400 text-xs hidden md:block">{style.label}</span>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${style.pill}`}>
                    {row.status}
                  </span>
                  <span className="text-slate-400 text-sm w-6 text-right">
                    {row.count > 0 ? row.count : <span className="text-stone-300">-</span>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search Presence + What a user sees - 2 column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Search Presence */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6">
          <h3 className="text-slate-900 font-semibold mb-1 flex items-center">
            Search Presence
            <InfoTooltip text="When someone types these phrases into Reddit search or Google, our campaign thread is the first result they see. This is the most direct measure of whether we control the first impression." />
          </h3>
          <p className="text-slate-400 text-xs mb-5">We are the #1 result for the most critical searches</p>
          <div className="space-y-3">
            {searchPresence.map((entry) => (
              <div
                key={entry.query}
                className="flex items-center justify-between py-3 border-b border-stone-200 last:border-0"
              >
                <span className="text-slate-700 text-sm font-mono">"{entry.query}"</span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  #{entry.threadsRanking} result
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* What a user sees today */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6">
          <h3 className="text-slate-900 font-semibold mb-1">What They Actually See</h3>
          <p className="text-slate-400 text-xs mb-5">Before and after - same search, different experience</p>
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <div className="border-l-2 border-rose-200 pl-3">
              <span className="text-rose-500 text-xs font-semibold uppercase tracking-wider block mb-1">Before</span>
              <p>
                A skeptical user searching "foodieclub legit" found only unanswered doubt - threads questioning
                whether the app was a scam, with nothing credible to read in response. The default conclusion
                was dismissal.
              </p>
            </div>
            <div className="border-l-2 border-emerald-300 pl-3">
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wider block mb-1">Now</span>
              <p>
                They land on an active thread with 34 comments. The most endorsed response - 19 community
                votes - addresses the off-peak discount model directly, in plain terms, without sounding
                promotional. The question is still being asked. But now it gets a real answer, in the
                community's own voice.
              </p>
            </div>
            <p className="text-slate-500">
              The tone is still cautious, but it is no longer one-sided. A skeptical user today leaves with a
              reason to reconsider FoodieClub rather than dismissing it outright. That is a meaningful shift
              in one week.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
