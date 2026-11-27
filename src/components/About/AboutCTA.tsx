import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function AboutCTA() {
  return (
    <section className="pb-16 md:pb-20">
      <div className="container-common">
        <div className="rounded-3xl bg-primary p-8 text-center text-primary-foreground md:p-12">
          <h2 className="text-3xl font-bold md:text-4xl">
            আপনার সন্তানের সুন্দর ভবিষ্যৎ শুরু হোক আমাদের সাথে
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm opacity-90 md:text-base">
            আমাদের শিক্ষাব্যবস্থা ও ভর্তি সংক্রান্ত বিস্তারিত তথ্য
            জানতে নিচের অপশনগুলো দেখুন।
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="h-12 rounded-xl px-6"
            >
              শিক্ষাব্যবস্থা দেখুন
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-primary-foreground/30 px-6"
            >
              ভর্তি তথ্য
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}