import type { LucideIcon } from "lucide-react";

/* =========================================================
   Site
========================================================= */

export interface SiteInfo {
  name: string;
  nameBn: string;
  description: string;
  established: string;
}

/* =========================================================
   Hero
========================================================= */

export interface HeroData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  admissionButton: string;
  aboutButton: string;
  trustTitle: string;
  trustDescription: string;
  image: string;
  imageAlt: string;
  floatingTitle: string;
  floatingText: string;
}

/* =========================================================
   About
========================================================= */

export interface AboutCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AboutData {
  badge: string;
  title: string;
  highlightedTitle: string;
  intro: string;
  image: string;
  imageAlt: string;
  establishedLabel: string;
  establishedYear: string;
  description: string;
  goal: AboutCard;
  education: AboutCard;
  buttonText: string;
}

/* =========================================================
   Features
========================================================= */

export interface FeaturesData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
}

export interface Feature {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

/* =========================================================
   Muhtamim Message
========================================================= */

export interface MuhtamimData {
  badge: string;
  title: string;
  highlightedTitle: string;
  image: string;
  imageAlt: string;
  messages: string[];
  name: string;
  designation: string;
  institution: string;
}

/* =========================================================
   Notice
========================================================= */

export interface NoticeSectionData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  allButtonText: string;
}

export interface Notice {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  isNew: boolean;
}

/* =========================================================
   Teachers
========================================================= */

export interface TeachersSectionData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  allButtonText: string;
}

export interface Teacher {
  id: number;
  name: string;
  designation: string;
  subject: string;
  image: string;
}

/* =========================================================
   Gallery
========================================================= */

export interface GallerySectionData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  filters: string[];
  allButtonText: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  className: string;
}

/* =========================================================
   Admission CTA
========================================================= */

export interface AdmissionCTAData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  admissionButton: string;
  contactButton: string;
}

/* =========================================================
   Contact
========================================================= */

export interface ContactSectionData {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  detailsButton: string;
  mapTitle: string;
  mapDescription: string;
  mapButton: string;
}

export interface ContactItem {
  id: number;
  icon: LucideIcon;
  title: string;
  value: string;
  href: string;
}

export type ContactInfo = ContactItem[];