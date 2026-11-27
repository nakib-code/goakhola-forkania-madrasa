import { AboutHero } from "@/components/About/AboutHero";
import { MadrasaIntro } from "@/components/About/MadrasaIntro";
import { MissionVision } from "@/components/About/MissionVision";
import { CoreValues } from "@/components/About/CoreValues";
import { Features } from "@/components/About/Features";
import { PrincipalMessage } from "@/components/About/PrincipalMessage";
import { Commitment } from "@/components/About/Commitment";
import { AboutCTA } from "@/components/About/AboutCTA";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <MadrasaIntro />
      <MissionVision />
      <CoreValues />
      <Features />
      <PrincipalMessage />
      <Commitment />
      <AboutCTA />
    </main>
  );
}