import AdmissionCTA from "@/components/Admission/AdmissionCTA";
import { AdmissionHero } from "@/components/Admission/AdmissionHero";
import AdmissionProcess from "@/components/Admission/AdmissionProcess";
import Eligibility from "@/components/Admission/Eligibility";
import FAQ from "@/components/Admission/FAQ";
import FeeStructure from "@/components/Admission/FeeStructure";
import ImportantDates from "@/components/Admission/ImportantDates";
import RequiredDocuments from "@/components/Admission/RequiredDocuments";

export default function admission
() {
  return (
    <>
     <AdmissionHero />
      <ImportantDates />

      <Eligibility />

      <AdmissionProcess />

      <RequiredDocuments />

      <FeeStructure />

      <FAQ />

      <AdmissionCTA />
    </>
    );
}
