export default function NarrativeContextBanner() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-4">
      {/* Pull-quote hook */}
      <div className="border-l-4 border-blue-600 bg-blue-50 rounded-r-xl px-6 py-5 mb-6">
        <p className="text-blue-800 text-base font-medium leading-relaxed italic">
          "Skepticism is no longer the dominant frame. Users are beginning to understand how FoodieClub works -
          which is the inflection point this stage of the pilot is designed to reach."
        </p>
      </div>

      {/* Compact two-column: Context + The Shift */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Context */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-5">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest block mb-3">
            Why This Matters
          </span>
          <p className="text-slate-700 text-sm leading-relaxed mb-2">
            FoodieClub is <span className="text-slate-900 font-semibold">already known</span> - the blocker is trust, not awareness.
            Users searching{' '}
            <span className="font-mono text-xs bg-stone-100 text-slate-700 px-1.5 py-0.5 rounded">"foodieclub reddit"</span>{' '}
            are not discovering the product for the first time.{' '}
            <span className="text-slate-900 font-medium">They are validating it.</span>
          </p>
          <p className="text-slate-600 text-sm leading-relaxed mb-3">
            Reddit is where that validation decision happens. This campaign is designed to change what they find when they look.
          </p>
          <p className="text-slate-500 text-sm leading-relaxed border-t border-stone-100 pt-3">
            Week 1 is not the moment to show conversion lift. It is the moment to change what a skeptical user
            finds when they search. In a category where trust is the barrier, that shift has to happen before
            anything else can. That is what this week is for.
          </p>
        </div>

        {/* Right: The Shift */}
        <div className="bg-white border border-stone-200 shadow-sm rounded-xl p-5">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest block mb-3">
            What the Conversation Sounds Like Now
          </span>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-rose-500 text-xs font-semibold uppercase tracking-wider block mb-2">Before Campaign</span>
              <ul className="space-y-1.5">
                {['"Is this legit?"', '"There must be a catch"', '"These apps are scams"'].map((q) => (
                  <li key={q} className="text-slate-400 text-sm italic leading-snug">{q}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wider block mb-2">Now - Week 1</span>
              <ul className="space-y-1.5">
                {['"Someone actually used it"', '"This explains how it works"', '"Might try it"'].map((q) => (
                  <li key={q} className="text-slate-700 text-sm italic leading-snug">{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
