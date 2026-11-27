import {
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "আমাদের ঠিকানা",
    value: "মাদ্রাসার সম্পূর্ণ ঠিকানা এখানে লিখুন",
  },
  {
    icon: Phone,
    title: "ফোন নম্বর",
    value: "01XXXXXXXXX",
  },
  {
    icon: Mail,
    title: "ইমেইল",
    value: "info@madrasa.edu.bd",
  },
  {
    icon: Clock3,
    title: "অফিস সময়",
    value: "রবি – বৃহস্পতি | সকাল ৯টা – বিকাল ৪টা",
  },
];

export function ContactInfo() {
  return (
    <section className="bg-muted/40 py-12 md:py-16">
      <div className="container-common">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-background p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-5 font-bold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}