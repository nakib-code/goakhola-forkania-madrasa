import { MapPin } from "lucide-react";

export function ContactMap() {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container-common">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold text-primary">আমাদের অবস্থান</p>

          <h2 className="mt-2 text-3xl font-bold md:text-4xl">কোথায় আমরা?</h2>
        </div>

        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl border bg-muted">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-8 w-8 text-primary" />
            </div>

            <h3 className="mt-5 text-xl font-bold">মাদ্রাসার অবস্থান</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              <iframe
                src="https://www.google.com/maps/dir///@23.1374848,90.4364032,29207m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI2MDgyNS4wIKXMDSoASAFQAw%3D%3D"
                className="h-[350px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}