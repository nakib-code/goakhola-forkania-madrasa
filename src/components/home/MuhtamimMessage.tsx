import Image from "next/image";

import { muhtamimData } from "@/data/home";

export function MuhtamimMessage() {
  return (
    <section className="section-common">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-8 text-center sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              {muhtamimData.badge}
            </span>

            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl md:text-4xl">
              {muhtamimData.title}{" "}
              <span className="text-primary">
                {muhtamimData.highlightedTitle}
              </span>
            </h2>
          </div>

          {/* Main Content */}
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
            {/* Image */}
            <div className="flex justify-center md:justify-start">
              <div className="relative w-full max-w-md">
                {/* Main Image */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-4 border-primary/10 bg-primary/5 shadow-lg">
                  <Image
                    src={muhtamimData.image}
                    alt={muhtamimData.imageAlt}
                    fill
                    priority={false}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Decorative Circle */}
                <div className="absolute -bottom-5 -left-5 -z-10 size-28 rounded-full bg-primary/10 sm:size-36" />

                {/* Small Decorative Element */}
                <div className="absolute -right-3 -top-3 -z-10 size-16 rounded-2xl bg-primary/5 sm:size-20" />
              </div>
            </div>

            {/* Message */}
            <div className="text-center md:text-left">
              {/* Messages */}
              <div className="space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {muhtamimData.messages.map((message, index) => (
                  <p key={index}>{message}</p>
                ))}
              </div>

              {/* Muhtamim Information */}
              <div className="mt-7 border-t border-border pt-5 text-center md:text-left">
                <h3 className="text-base font-semibold sm:text-lg">
                  {muhtamimData.name}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {muhtamimData.designation}
                </p>

                <p className="text-xs text-muted-foreground sm:text-sm">
                  {muhtamimData.institution}
                </p>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}