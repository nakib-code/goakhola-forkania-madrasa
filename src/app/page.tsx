import { AboutSection } from "@/components/home/AboutSection";
import { AcademicProgramsSection } from "@/components/home/AcademicProgramsSection";
import { AdmissionCTASection } from "@/components/home/AdmissionCTASection";
import { ContactSection } from "@/components/home/ContactSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Hero } from "@/components/home/Hero";
import { MuhtamimMessage } from "@/components/home/MuhtamimMessage";
import { NoticeSection } from "@/components/home/NoticeSection";
import { TeachersSection } from "@/components/home/TeachersSection";
import { getSchoolBranding } from "@/lib/school-branding";

export const dynamic = "force-dynamic";

export default async function Home() {
  const branding = await getSchoolBranding();

  return (
    <main>
      <Hero branding={branding} />
      <div className="container-common">
        <AboutSection />
      </div>
      <AcademicProgramsSection />
      <FacilitiesSection />
      <div className="container-common">
        <NoticeSection />
        <MuhtamimMessage />
        <TeachersSection />
        <GallerySection />
        <AdmissionCTASection branding={branding} />
        <ContactSection branding={branding} />
      </div>
    </main>
  );
}
