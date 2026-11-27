import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import type {
  AboutData,
  AdmissionCTAData,
  ContactInfo,
  ContactSectionData,
  Feature,
  FeaturesData,
  GalleryItem,
  GallerySectionData,
  HeroData,
  MuhtamimData,
  Notice,
  NoticeSectionData,
  SiteInfo,
  Teacher,
  TeachersSectionData,
} from "@/types/home";

/* =========================================================
   Site Information
========================================================= */

export const siteInfo: SiteInfo = {
  name: "Darul Uloom",
  nameBn: "দারুল উলুম",
  description:
    "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে শিক্ষার্থীদের জ্ঞান, নৈতিকতা ও আদর্শের মাধ্যমে গড়ে তোলাই আমাদের লক্ষ্য।",
  established: "১৯XX",
};

/* =========================================================
   Hero Section
========================================================= */

export const heroData: HeroData = {
  badge: "২০২৬ শিক্ষাবর্ষে ভর্তি চলছে",
  title: "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে",
  highlightedTitle: "আলোকিত প্রজন্ম গড়ি",
  description:
    "কুরআন-সুন্নাহর শিক্ষার পাশাপাশি আধুনিক জ্ঞান, নৈতিকতা ও মানবিক মূল্যবোধের মাধ্যমে আপনার সন্তানকে গড়ে তুলুন একটি সুন্দর ভবিষ্যতের জন্য।",
  admissionButton: "ভর্তি তথ্য দেখুন",
  aboutButton: "আমাদের সম্পর্কে",
  trustTitle: "জ্ঞান • নৈতিকতা • আদর্শ",
  trustDescription: "সুন্দর ভবিষ্যতের প্রত্যয়ে",
  image: "/images/hero.webp",
  imageAlt: "দারুল উলুম মাদ্রাসার শিক্ষার্থীরা",
  floatingTitle: "আমাদের লক্ষ্য",
  floatingText: "আদর্শ মানুষ গড়ে তোলা",
};

/* =========================================================
   About Section
========================================================= */

export const aboutData: AboutData = {
  badge: "আমাদের সম্পর্কে",
  title: "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে",
  highlightedTitle: "আগামীর প্রজন্ম",
  intro:
    "দারুল উলুম একটি আদর্শ দ্বীনি শিক্ষা প্রতিষ্ঠান। শিক্ষার্থীদের জ্ঞান, নৈতিকতা ও আদর্শের সমন্বয়ে গড়ে তোলাই আমাদের প্রধান লক্ষ্য।",
  image: "/images/madrasa-campus.jpeg",
  imageAlt: "দারুল উলুম মাদ্রাসা",
  establishedLabel: "প্রতিষ্ঠিত",
  establishedYear: "১৯XX",
  description:
    "মহান আল্লাহর সন্তুষ্টি অর্জন এবং শিক্ষার্থীদের দ্বীনি জ্ঞান, নৈতিকতা ও প্রয়োজনীয় আধুনিক জ্ঞানে সমৃদ্ধ করে গড়ে তোলার উদ্দেশ্যে আমাদের প্রতিষ্ঠান কাজ করে যাচ্ছে। আমরা বিশ্বাস করি, একজন শিক্ষার্থীর সুন্দর ভবিষ্যতের জন্য জ্ঞান অর্জনের পাশাপাশি উত্তম চরিত্র ও নৈতিক মূল্যবোধ অত্যন্ত গুরুত্বপূর্ণ।",
  goal: {
    icon: Target,
    title: "আমাদের লক্ষ্য",
    description:
      "জ্ঞানী, আদর্শবান ও নৈতিকতাসম্পন্ন মানুষ হিসেবে শিক্ষার্থীদের গড়ে তোলা।",
  },
  education: {
    icon: BookOpen,
    title: "শিক্ষার উদ্দেশ্য",
    description:
      "দ্বীনি ও নৈতিক শিক্ষার পাশাপাশি প্রয়োজনীয় জ্ঞান অর্জনের সুযোগ তৈরি করা।",
  },
  buttonText: "বিস্তারিত জানুন",
};

/* =========================================================
   Features Section
========================================================= */

export const featuresData: FeaturesData = {
  badge: "আমাদের বৈশিষ্ট্য",
  title: "শিক্ষার্থীদের জন্য",
  highlightedTitle: "আমাদের বিশেষ উদ্যোগ",
  description:
    "জ্ঞান, নৈতিকতা ও আদর্শের সমন্বয়ে শিক্ষার্থীদের সুন্দর ভবিষ্যৎ গঠনে আমরা প্রতিশ্রুতিবদ্ধ।",
};

export const features: Feature[] = [
  {
    id: 1,
    icon: BookOpen,
    title: "দ্বীনি ও নৈতিক শিক্ষা",
    description:
      "কুরআন-সুন্নাহর আলোকে শিক্ষার্থীদের দ্বীনি জ্ঞান ও নৈতিক মূল্যবোধ গড়ে তোলা।",
  },
  {
    id: 2,
    icon: GraduationCap,
    title: "মানসম্মত পাঠদান",
    description:
      "শিক্ষার্থীদের প্রয়োজন অনুযায়ী সুন্দর ও কার্যকর পাঠদানের মাধ্যমে জ্ঞান অর্জনে সহায়তা করা।",
  },
  {
    id: 3,
    icon: Users,
    title: "অভিজ্ঞ শিক্ষক মণ্ডলী",
    description:
      "শিক্ষার্থীদের প্রতি যত্নশীল ও দায়িত্বশীল শিক্ষক মণ্ডলীর মাধ্যমে পাঠদান।",
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "নিরাপদ শিক্ষার পরিবেশ",
    description:
      "শিক্ষার্থীদের জন্য সুন্দর, সুশৃঙ্খল ও নিরাপদ শিক্ষার পরিবেশ নিশ্চিত করা।",
  },
  {
    id: 5,
    icon: Sparkles,
    title: "চরিত্র গঠন",
    description:
      "সততা, শৃঙ্খলা, দায়িত্ববোধ ও উত্তম চরিত্র গঠনে শিক্ষার্থীদের উৎসাহিত করা।",
  },
  {
    id: 6,
    icon: HeartHandshake,
    title: "মানবিক মূল্যবোধ",
    description:
      "সহমর্মিতা, পারস্পরিক সম্মান ও সমাজের প্রতি দায়িত্ববোধ গড়ে তোলার চেষ্টা করা।",
  },
];

/* =========================================================
   Muhtamim Message
========================================================= */

export const muhtamimData: MuhtamimData = {
  badge: "মুহতামিমের বাণী",
  title: "জ্ঞান, আদর্শ ও নৈতিকতার সমন্বয়ে",
  highlightedTitle: "সুন্দর ভবিষ্যৎ",
  image: "/images/muhtamim.jpeg",
  imageAlt: "দারুল উলুমের মুহতামিম",

  messages: [
    "বিসমিল্লাহির রাহমানির রাহিম। মহান আল্লাহর অশেষ রহমত ও মেহেরবানিতে দারুল উলুম মাদরাসা দ্বীনি ও নৈতিক শিক্ষার পাশাপাশি শিক্ষার্থীদের যুগোপযোগী জ্ঞান অর্জনের সুযোগ করে দিতে আন্তরিকভাবে কাজ করে যাচ্ছে। আমাদের বিশ্বাস, শিক্ষা শুধু জ্ঞান অর্জনের মাধ্যম নয়; বরং একজন মানুষের চিন্তা, চরিত্র, মূল্যবোধ ও দায়িত্ববোধ গঠনের অন্যতম প্রধান ভিত্তি।",

    "আমাদের লক্ষ্য হলো কুরআন-সুন্নাহর আলোকে শিক্ষার্থীদের ঈমান, আমল ও উত্তম চরিত্রে সমৃদ্ধ করার পাশাপাশি বাংলা, আরবি, ইংরেজি ও প্রয়োজনীয় সাধারণ শিক্ষায় দক্ষ করে গড়ে তোলা। আমরা এমন একটি সুন্দর ও সুশৃঙ্খল শিক্ষার পরিবেশ নিশ্চিত করতে চাই, যেখানে প্রতিটি শিক্ষার্থী নিজের মেধা ও যোগ্যতা বিকাশের সুযোগ পাবে এবং সততা, শৃঙ্খলা, দায়িত্ববোধ ও মানবিক মূল্যবোধকে জীবনের অংশ হিসেবে গ্রহণ করবে।",

    "আমরা আশা করি, আমাদের শিক্ষার্থীরা ভবিষ্যতে নিজেদের পরিবার, সমাজ ও দেশের জন্য যোগ্য, সৎ ও দায়িত্বশীল নাগরিক হিসেবে ভূমিকা রাখবে। মহান আল্লাহ আমাদের এই শিক্ষা কার্যক্রমকে কবুল করুন এবং আমাদের সকল প্রচেষ্টাকে শিক্ষার্থীদের সুন্দর ভবিষ্যৎ ও দ্বীনের কল্যাণে কাজে লাগানোর তাওফিক দান করুন। আমিন।",
  ],

  name: "মাওলানা [মুহতামিমের নাম]",
  designation: "মুহতামিম",
  institution: "দারুল উলুম",
};

/* =========================================================
   Notice Section
========================================================= */

export const noticeSectionData: NoticeSectionData = {
  badge: "নোটিশ",
  title: "গুরুত্বপূর্ণ",
  highlightedTitle: "নোটিশ ও ঘোষণা",
  description:
    "দারুল উলুমের সর্বশেষ নোটিশ, বিজ্ঞপ্তি ও গুরুত্বপূর্ণ ঘোষণা এখানে পাওয়া যাবে।",
  allButtonText: "সব নোটিশ দেখুন",
};

export const notices: Notice[] = [
  {
    id: 1,
    title: "২০২৬ শিক্ষাবর্ষে ভর্তি বিজ্ঞপ্তি",
    description:
      "নতুন শিক্ষাবর্ষে বিভিন্ন শ্রেণিতে ভর্তি কার্যক্রম শুরু হয়েছে।",
    date: "১৮ আগস্ট ২০২৬",
    category: "ভর্তি",
    isNew: true,
  },
  {
    id: 2,
    title: "বার্ষিক পরীক্ষার সময়সূচি",
    description:
      "২০২৬ সালের বার্ষিক পরীক্ষার সময়সূচি প্রকাশ করা হয়েছে।",
    date: "১৫ আগস্ট ২০২৬",
    category: "পরীক্ষা",
    isNew: false,
  },
  {
    id: 3,
    title: "সাপ্তাহিক ছুটির বিজ্ঞপ্তি",
    description:
      "মাদ্রাসার সাপ্তাহিক ছুটি ও নির্ধারিত কার্যক্রম সম্পর্কে বিজ্ঞপ্তি।",
    date: "১২ আগস্ট ২০২৬",
    category: "সাধারণ",
    isNew: false,
  },
  {
    id: 4,
    title: "অভিভাবক সমাবেশের বিজ্ঞপ্তি",
    description:
      "শিক্ষার্থীদের শিক্ষা ও অগ্রগতি নিয়ে অভিভাবক সমাবেশ অনুষ্ঠিত হবে।",
    date: "১০ আগস্ট ২০২৬",
    category: "সমাবেশ",
    isNew: false,
  },
];

/* =========================================================
   Teachers Section
========================================================= */

export const teachersSectionData: TeachersSectionData = {
  badge: "শিক্ষক মণ্ডলী",
  title: "আমাদের সম্মানিত",
  highlightedTitle: "শিক্ষকবৃন্দ",
  description:
    "অভিজ্ঞ ও দায়িত্বশীল শিক্ষক মণ্ডলীর তত্ত্বাবধানে শিক্ষার্থীদের জ্ঞান, নৈতিকতা ও আদর্শ গঠনে আমরা আন্তরিকভাবে কাজ করে যাচ্ছি।",
  allButtonText: "সকল শিক্ষক দেখুন",
};

export const teachers: Teacher[] = [
  {
    id: 1,
    name: "মাওলানা আব্দুল্লাহ",
    designation: "প্রধান শিক্ষক",
    subject: "দ্বীনি শিক্ষা",
    image: "/images/teachers/teacher.jpeg",
  },
  {
    id: 2,
    name: "মাওলানা আব্দুর রহমান",
    designation: "সহকারী শিক্ষক",
    subject: "কুরআন ও হাদিস",
    image: "/images/teachers/teacher.jpeg",
  },
  {
    id: 3,
    name: "মাওলানা আবু বকর",
    designation: "সহকারী শিক্ষক",
    subject: "আরবি ও ফিকহ",
    image: "/images/teachers/teacher.jpeg",
  },
  {
    id: 4,
    name: "মাওলানা মুহাম্মদ হাসান",
    designation: "সহকারী শিক্ষক",
    subject: "বাংলা ও সাধারণ শিক্ষা",
    image: "/images/teachers/teacher.jpeg",
  },
];

/* =========================================================
   Gallery Section
========================================================= */

export const gallerySectionData: GallerySectionData = {
  badge: "ফটো গ্যালারি",
  title: "আমাদের",
  highlightedTitle: "স্মরণীয় মুহূর্ত",
  description:
    "শিক্ষা, সংস্কৃতি ও বিভিন্ন কার্যক্রমের কিছু স্মরণীয় মুহূর্ত আমাদের গ্যালারিতে তুলে ধরা হয়েছে।",
  filters: ["সকল", "শিক্ষা", "অনুষ্ঠান", "ক্যাম্পাস"],
  allButtonText: "সব ছবি দেখুন",
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "শিক্ষার্থীদের পাঠদান",
    category: "শিক্ষা",
    image: "/images/gallery/gallery.jpeg",
    className: "md:row-span-2",
  },
  {
    id: 2,
    title: "মাদ্রাসা প্রাঙ্গণ",
    category: "ক্যাম্পাস",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
  {
    id: 3,
    title: "শিক্ষার্থীদের কার্যক্রম",
    category: "কার্যক্রম",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
  {
    id: 4,
    title: "বার্ষিক অনুষ্ঠান",
    category: "অনুষ্ঠান",
    image: "/images/gallery/gallery.jpeg",
    className: "md:col-span-2",
  },
  {
    id: 5,
    title: "স্মরণীয় মুহূর্ত",
    category: "অনুষ্ঠান",
    image: "/images/gallery/gallery.jpeg",
    className: "",
  },
];

/* =========================================================
   Admission CTA
========================================================= */

export const admissionCTAData: AdmissionCTAData = {
  badge: "ভর্তি কার্যক্রম",
  title: "আপনার সন্তানের সুন্দর ভবিষ্যৎ",
  highlightedTitle: "গড়ার যাত্রা শুরু হোক আজ থেকেই",
  description:
    "দ্বীনি শিক্ষা, নৈতিকতা ও আদর্শের সমন্বয়ে আপনার সন্তানকে গড়ে তুলতে দারুল উলুমের সাথে যুক্ত হোন। ভর্তি সংক্রান্ত বিস্তারিত তথ্য জানতে আমাদের সাথে যোগাযোগ করুন।",
  admissionButton: "ভর্তি সম্পর্কে জানুন",
  contactButton: "যোগাযোগ করুন",
};

/* =========================================================
   Contact Section
========================================================= */

export const contactSectionData: ContactSectionData = {
  badge: "যোগাযোগ",
  title: "আমাদের সাথে",
  highlightedTitle: "যোগাযোগ করুন",
  description:
    "ভর্তি, শিক্ষা কার্যক্রম অথবা যেকোনো তথ্যের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।",
  detailsButton: "বিস্তারিত যোগাযোগ",
  mapTitle: "আমাদের অবস্থান",
  mapDescription:
    "দারুল উলুমের সঠিক অবস্থান দেখতে Google Maps ব্যবহার করুন।",
  mapButton: "Google Maps-এ দেখুন",
};

/* =========================================================
   Contact Information
========================================================= */

export const contactInfo: ContactInfo = [
  {
    id: 1,
    icon: MapPin,
    title: "ঠিকানা",
    value: "গোয়াখোলা, শিবচর, মাদারীপুর, বাংলাদেশ",
    href: "#",
  },
  {
    id: 2,
    icon: Phone,
    title: "ফোন",
    value: "01856682104",
    href: "tel:01856682104",
  },
  {
    id: 3,
    icon: Mail,
    title: "ইমেইল",
    value: "info@example.com",
    href: "mailto:info@example.com",
  },
  {
    id: 4,
    icon: BookOpen,
    title: "কার্যক্রমের সময়",
    value: "শনিবার — বৃহস্পতিবার | সকাল ৮টা — বিকাল ৪টা",
    href: "#",
  },
];