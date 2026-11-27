import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { contactInfo, contactSectionData } from "@/data/home";

export function ContactSection() {
  return (
    <section className="section-common">
      <div className="container-common">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
            {contactSectionData.badge}
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
            {contactSectionData.title}{" "}
            <span className="text-primary">
              {contactSectionData.highlightedTitle}
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {contactSectionData.description}
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-3 sm:space-y-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex items-start gap-4 rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.title}
                    </p>

                    <p className="mt-1 break-words text-sm font-medium leading-6 sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </Link>
              );
            })}

            {/* CTA */}
            <div className="pt-3">
              <Link
                href="/contact"
                className="button-common button-primary w-full sm:w-auto"
              >
                {contactSectionData.detailsButton}

                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border bg-muted shadow-sm">
            <div className="flex min-h-[320px] items-center justify-center sm:min-h-[380px] lg:min-h-[430px]">
              <div className="px-6 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="size-7" />
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  {contactSectionData.mapTitle}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                  {contactSectionData.mapDescription}
                </p>

                <Link
                  href="#"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  {contactSectionData.mapButton}

                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}