import { FoundingStory } from "@/components/History/FoundingStory";
import { HistoryHero } from "@/components/History/HistoryHero";
import { HistoryPresent } from "@/components/History/HistoryPresent";
import { HistoryTimeline } from "@/components/History/HistoryTimeline";

export default function HistoryPage() {
  return (
    <main>
      <HistoryHero />
      <FoundingStory />
      <HistoryTimeline />
      <HistoryPresent />
    </main>
  );
}