import { MessageCircle, Phone } from "lucide-react";
import { Button } from "../ui/button";

export function QuickContact() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="rounded-3xl bg-primary p-8 text-center text-primary-foreground md:p-12">
          <h2 className="text-3xl font-bold md:text-4xl">
            সরাসরি যোগাযোগ করতে চান?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 opacity-90 md:text-base">
            জরুরি প্রয়োজনে আমাদের সাথে সরাসরি ফোন অথবা WhatsApp-এর
            মাধ্যমে যোগাযোগ করুন।
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="h-12 rounded-xl px-6"
            >
              <Phone className="mr-2 h-4 w-4" />
              কল করুন
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-primary-foreground/30 px-6"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}