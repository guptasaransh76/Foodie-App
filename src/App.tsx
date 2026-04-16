import data from './data/campaign.json';
import Header from './components/Header';
import NarrativeContextBanner from './components/NarrativeContextBanner';
import SnapshotSection from './components/SnapshotSection';
import ConversationHealthSection from './components/ConversationHealthSection';
import NarrativeSection from './components/NarrativeSection';
import TakeawaysSection from './components/TakeawaysSection';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Header
        client={data.client}
        week={data.campaign.week}
        totalWeeks={4}
        start={data.campaign.reportingPeriod.start}
        end={data.campaign.reportingPeriod.end}
      />

      <main>
        <NarrativeContextBanner />
        <SnapshotSection
          summary={data.summary}
          baseline={data.baseline}
        />
        <ConversationHealthSection
          credibilitySignalBreakdown={data.credibilitySignalBreakdown}
          highlightComments={data.highlightComments}
          weeklyTrend={data.weeklyTrend}
        />
        <NarrativeSection
          narrativeCoverage={data.narrativeCoverage}
          searchPresence={data.searchPresence}
        />
        <TakeawaysSection
          takeaways={data.takeaways}
          recommendedNextSteps={data.recommendedNextSteps}
          scheduledThreadsRemaining={data.summary.scheduledThreadsRemaining}
        />
      </main>

      <footer className="border-t border-stone-200 mt-10">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex items-center justify-between text-slate-400 text-xs flex-wrap gap-2">
          <span>{data.client} · Reddit Campaign Dashboard · Week {data.campaign.week}</span>
          <span>Reporting period: {data.campaign.reportingPeriod.start} – {data.campaign.reportingPeriod.end}</span>
        </div>
      </footer>
    </div>
  );
}
