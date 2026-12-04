import { AboutCTA } from "@/components/About/AboutCTA";
import { AboutHero } from "@/components/About/AboutHero";
import { Commitment } from "@/components/About/Commitment";
import { CoreValues } from "@/components/About/CoreValues";
import { Features } from "@/components/About/Features";
import { MadrasaIntro } from "@/components/About/MadrasaIntro";
import { MissionVision } from "@/components/About/MissionVision";
import { PrincipalMessage } from "@/components/About/PrincipalMessage";

export default function AboutPage() {
  return (
    <main className="container-common">
      <AboutHero />
      <MadrasaIntro />
      <MissionVision />
      <CoreValues />
      <PrincipalMessage />
      <Features />
      <Commitment />
      <AboutCTA />
    </main>
  );
}
