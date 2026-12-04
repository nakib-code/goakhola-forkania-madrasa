import { Quote } from "lucide-react";

export function PrincipalMessage() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="grid items-center gap-10 md:grid-cols-[280px_1fr] md:gap-14">
          {/* Principal Image */}
          <div className="mx-auto h-64 w-64 overflow-hidden rounded-3xl">
            <img
              src="/images/teachers/teacher.jpeg"
              alt="অধ্যক্ষ"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Message */}
          <div>
            <Quote className="h-10 w-10 text-primary/40" />

            <p className="mt-4 text-xl font-medium leading-9 md:text-2xl">
              “আমাদের লক্ষ্য শুধু শিক্ষার্থীকে শিক্ষিত করা নয়;
              বরং জ্ঞান, নৈতিকতা ও আদর্শের মাধ্যমে একজন ভালো
              মানুষ হিসেবে গড়ে তোলা।”
            </p>

            <div className="mt-6">
              <p className="font-bold">মাওলানা ................</p>
              <p className="text-sm text-muted-foreground">
                অধ্যক্ষ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}