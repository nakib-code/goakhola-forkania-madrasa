import { AdmissionCTASection } from "@/components/home/AdmissionCTASection";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { NoticeSection } from "@/components/home/NoticeSection";
import { getSchoolBranding } from "@/lib/school-branding";

export const dynamic = "force-dynamic";

export default async function Home() {
  const branding = await getSchoolBranding();

  return (
    <div className="container-common">
      <Hero branding={branding} />
      <NoticeSection />
      <AdmissionCTASection branding={branding} />
      <ContactSection branding={branding} />
    </div>
  );
}
