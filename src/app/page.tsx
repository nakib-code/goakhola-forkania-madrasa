import { AboutSection } from "@/components/home/AboutSection";
import { AdmissionCTASection } from "@/components/home/AdmissionCTASection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Hero } from "@/components/home/Hero";
import { MuhtamimMessage } from "@/components/home/MuhtamimMessage";
import { NoticeSection } from "@/components/home/NoticeSection";
import { TeachersSection } from "@/components/home/TeachersSection";

export default function Home() {
  return (
    <div className="container-common">
      <Hero/>
      <AboutSection />
      <MuhtamimMessage />
      <FeaturesSection />
      <NoticeSection />
      <GallerySection />
      <TeachersSection />
      <AdmissionCTASection />
      <ContactSection />
    </div>
    );
}
