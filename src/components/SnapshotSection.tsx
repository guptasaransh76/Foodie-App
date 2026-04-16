import InfoTooltip from './InfoTooltip';

interface Summary {
  scheduledThreadsRemaining: number;
  totalComments: number;
  positiveSentimentPct: number;
  negativeSentimentPct: number;
  credibilitySignals: number;
}

interface Baseline {
  positiveSentimentPct: number;
  negativeSentimentPct: number;
}

interface SnapshotSectionProps {
  summary: Summary;
  baseline: Baseline;
}

interface CardProps {
  label: string;
  tooltip?: string;
  value: string | number;
  sub?: string;
  trend?: { value: string; trendLabel: string; direction: 'up' | 'down' | 'neutral'; good: boolean };
  accent?: string;
}

function MetricCard({ label, tooltip, value, sub, trend, accent = 'text-slate-900' }: CardProps) {
  const trendColor =
    trend?.good
      ? trend.direction === 'up'
        ? 'text-emerald-600'
        : 'text-rose-500'
      : trend?.direction === 'up'
      ? 'text-rose-500'
      : 'text-emerald-600';

  const arrow = trend?.direction === 'up' ? '↑' : trend?.direction === 'down' ? '↓' : '→';

  return (
    <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6 flex flex-col gap-2">
      <span className="text-slate-500 text-xs font-medium uppercase tracking-wider flex items-center">
        {label}
        {tooltip && <InfoTooltip text={tooltip} />}
      </span>
      <span className={`text-4xl font-bold ${accent}`}>{value}</span>
      {sub && <span className="text-slate-400 text-xs">{sub}</span>}
      {trend && (
        <span className={`text-xs font-semibold flex items-center gap-0.5 ${trendColor}`}>
          {arrow} {trend.value}
          <InfoTooltip text={trend.trendLabel} />
        </span>
      )}
    </div>
  );
}

export default function SnapshotSection({ summary, baseline }: SnapshotSectionProps) {
  const positiveDelta = summary.positiveSentimentPct - baseline.positiveSentimentPct;
  const negativeDelta = summary.negativeSentimentPct - baseline.negativeSentimentPct;

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="mb-6">
        <h2 className="text-slate-900 text-2xl font-bold">The Signal</h2>
        <p className="text-slate-500 text-sm mt-1">Yes. Here is how much, and what it means.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          label="Positive Sentiment"
          value={`${summary.positiveSentimentPct}%`}
          accent="text-emerald-600"
          sub="Skepticism is no longer the majority frame in this conversation"
          trend={{
            value: `+${positiveDelta} pts - nearly double the pre-campaign share`,
            trendLabel: `Before the campaign, only ${baseline.positiveSentimentPct}% of Reddit comments about FoodieClub were positive. This week it's ${summary.positiveSentimentPct}% - a ${positiveDelta}-point improvement in 7 days.`,
            direction: positiveDelta > 0 ? 'up' : 'down',
            good: true,
          }}
        />
        <MetricCard
          label="Negative Sentiment"
          value={`${summary.negativeSentimentPct}%`}
          accent="text-rose-500"
          sub="Doubt has retreated but hasn't disappeared - a strong, realistic result for Week 1 in a skeptical category"
          trend={{
            value: `-${Math.abs(negativeDelta)} pts - the dominant frame has flipped`,
            trendLabel: `Before the campaign, ${baseline.negativeSentimentPct}% of comments were negative - it dominated the conversation. That has dropped to ${summary.negativeSentimentPct}%. Skepticism still exists, as expected, but it is no longer the loudest voice.`,
            direction: negativeDelta > 0 ? 'up' : 'down',
            good: false,
          }}
        />
        <MetricCard
          label="Trust Signals"
          value={summary.credibilitySignals}
          accent="text-amber-600"
          sub="On Reddit, a handful of credible comments in the right thread reaches far more people than the comment count suggests - most readers never reply"
          tooltip="Comments that build trust - a user explaining how the app works, sharing a real experience, or expressing intent to try it. On Reddit, these carry more weight than marketing copy because they come from community members, not the brand."
        />
      </div>

      {/* Silent reader callout */}
      <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 flex gap-4 items-start">
        <span className="text-blue-400 text-lg mt-0.5 flex-shrink-0">⟳</span>
        <div>
          <p className="text-slate-700 text-sm font-medium mb-0.5">
            These numbers represent only visible engagement.
          </p>
          <p className="text-slate-500 text-sm leading-relaxed">
            On Reddit, one credible thread is read by thousands of silent users who never comment. The{' '}
            {summary.totalComments} comments above are signals - not the ceiling. Every user who searched
            "foodieclub reddit" this week landed in this conversation.
          </p>
        </div>
      </div>
    </section>
  );
}
