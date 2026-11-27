import { Activities } from "@/components/Education/Activities";
import { Assessment } from "@/components/Education/Assessment";
import { Curriculum } from "@/components/Education/Curriculum";
import { EducationCTA } from "@/components/Education/EducationCTA";
import { EducationHero } from "@/components/Education/EducationHero";
import { EducationLevels } from "@/components/Education/EducationLevels";
import { EducationPhilosophy } from "@/components/Education/EducationPhilosophy";
import { EducationStreams } from "@/components/Education/EducationStreams";
import { TeachingMethod } from "@/components/Education/TeachingMethod";


export default function EducationPage() {
  return (
    <main>
      <EducationHero />
      <EducationPhilosophy />
      <EducationStreams />
      <EducationLevels />
      <Curriculum />
      <TeachingMethod />
      <Activities />
      <Assessment />
      <EducationCTA />
    </main>
  );
}