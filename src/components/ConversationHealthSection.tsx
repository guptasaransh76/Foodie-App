import InfoTooltip from './InfoTooltip';

interface CredibilitySignal {
  type: string;
  count: number;
}

interface HighlightComment {
  type: string;
  text: string;
  upvotes: number;
}

interface WeeklyTrendEntry {
  positive: number;
}

interface ConversationHealthSectionProps {
  credibilitySignalBreakdown: CredibilitySignal[];
  highlightComments: HighlightComment[];
  weeklyTrend: WeeklyTrendEntry[];
}

export default function ConversationHealthSection({
  credibilitySignalBreakdown,
  highlightComments,
  weeklyTrend,
}: ConversationHealthSectionProps) {
  const bestComment = highlightComments
    .filter((c) => c.type === 'positive')
    .sort((a, b) => b.upvotes - a.upvotes)[0];

  const firstDayPositive = weeklyTrend[0]?.positive ?? 0;
  const lastDayPositive = weeklyTrend[weeklyTrend.length - 1]?.positive ?? 0;

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10 border-t border-stone-200">
      <div className="mb-8">
        <h2 className="text-slate-900 text-2xl font-bold">The Evidence</h2>
        <p className="text-slate-500 text-sm mt-1">What does the trust-building actually look like in practice?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Credibility Signals */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6">
          <h3 className="text-slate-900 font-semibold mb-1 flex items-center">
            How Trust is Being Built
            <InfoTooltip text="Real-sounding comments that explain, validate, or share first-hand experience - the kind that sway silent readers who are on the fence about FoodieClub." />
          </h3>
          <p className="text-slate-400 text-xs mb-5">
            The specific behaviours that shift undecided readers toward consideration
          </p>
          <div className="space-y-3 mb-5">
            {credibilitySignalBreakdown.map((signal) => (
              <div key={signal.type} className="flex items-center justify-between gap-3">
                <span className="text-slate-600 text-sm flex-1">{signal.type}</span>
                <span className="bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold px-2.5 py-1 rounded-full min-w-[28px] text-center">
                  {signal.count}
                </span>
              </div>
            ))}
          </div>
          {/* Trend insight replacing area chart */}
          <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3">
            <p className="text-slate-600 text-sm leading-relaxed">
              Positive comments grew from{' '}
              <span className="font-semibold text-slate-900">{firstDayPositive}</span> on Day 1 to{' '}
              <span className="font-semibold text-emerald-600">{lastDayPositive}</span> by Day 7. Small
              numbers, but they are accumulating in the right direction - not dropping off.
            </p>
          </div>
        </div>

        {/* Best highlight comment */}
        {bestComment && (
          <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 flex flex-col">
            <h3 className="text-slate-900 font-semibold mb-1">The Comment That Moves the Needle</h3>
            <p className="text-slate-400 text-xs mb-5">
              The most upvoted comment in the thread - community-endorsed, not planted
            </p>
            <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-xl p-5">
              <p className="text-slate-800 text-base leading-relaxed italic mb-4">
                "{bestComment.text}"
              </p>
              <div className="flex items-center justify-between">
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-full capitalize">
                  {bestComment.type}
                </span>
                <span className="text-slate-500 text-xs flex items-center gap-1">
                  ▲ {bestComment.upvotes} upvotes
                  <InfoTooltip text="Upvotes on Reddit mean the community agreed with this comment enough to endorse it. 19 upvotes on a positive, explanatory comment means real users - not our campaign - are validating this message." />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
