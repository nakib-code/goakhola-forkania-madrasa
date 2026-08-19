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
    <div>
      <Hero/>
      <MuhtamimMessage />
      <AboutSection />
      <FeaturesSection />
      <NoticeSection />
      <TeachersSection />
      <GallerySection />
      <AdmissionCTASection />
      <ContactSection />
    </div>
    );
}
