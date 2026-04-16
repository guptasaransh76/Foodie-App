interface TakeawaysSectionProps {
  takeaways: string[];
  recommendedNextSteps: string[];
  scheduledThreadsRemaining: number;
}

export default function TakeawaysSection({ takeaways, recommendedNextSteps, scheduledThreadsRemaining }: TakeawaysSectionProps) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10 border-t border-stone-200">
      <div className="mb-8">
        <h2 className="text-slate-900 text-2xl font-bold">Takeaways &amp; Next Steps</h2>
        <p className="text-slate-500 text-sm mt-1">What we learned this week and where we go from here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Key Insights */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-6 h-6 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 text-xs font-bold">
              →
            </span>
            <h3 className="text-slate-900 font-semibold">What We're Seeing</h3>
          </div>
          <ul className="space-y-4">
            {takeaways.slice(0, 3).map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-stone-100 border border-stone-300 text-slate-500 text-xs flex items-center justify-center flex-shrink-0 font-medium">
                  {i + 1}
                </span>
                <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended Next Steps */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-bold">
              ✓
            </span>
            <h3 className="text-slate-900 font-semibold">What We Do Next</h3>
          </div>
          <ul className="space-y-4">
            {recommendedNextSteps.slice(0, 3).map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center justify-center flex-shrink-0 font-medium">
                  {i + 1}
                </span>
                <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scaling logic callout */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-6 py-5 flex items-start justify-between gap-6 flex-wrap">
        <div className="flex-1 min-w-0">
          <p className="text-slate-900 text-sm font-semibold mb-1">Week 1 validated the conversation format.</p>
          <p className="text-slate-600 text-sm leading-relaxed">
            The {scheduledThreadsRemaining} scheduled threads are not repeats. Each one addresses a different
            remaining doubt and gives us another chance to shape what a skeptical user finds when they search.
            By the end of the pilot, the goal is to have addressed the main objections that still create
            hesitation. The pilot is on track. The right early signals are there, and the remaining threads
            are designed to build on them.
          </p>
        </div>
        <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0 self-center">
          Weeks 2–4 planned
        </span>
      </div>
    </section>
  );
}
