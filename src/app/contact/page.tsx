import { ContactForm } from "@/components/Contact/ContactForm";
import { ContactHero } from "@/components/Contact/ContactHero";
import { ContactInfo } from "@/components/Contact/ContactInfo";
import { ContactMap } from "@/components/Contact/ContactMap";
import { QuickContact } from "@/components/Contact/QuickContact";


export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactMap />
      <QuickContact />
    </main>
  );
}