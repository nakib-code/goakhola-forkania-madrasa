"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "../ui/button";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  }

  return (
    <section className="py-16 md:py-20">
      <div className="container-common">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-primary">
              যোগাযোগ
            </p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              আপনার বার্তা পাঠান
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              আপনার কোনো প্রশ্ন, পরামর্শ বা প্রয়োজন থাকলে নিচের
              ফর্মটি পূরণ করে আমাদের কাছে বার্তা পাঠাতে পারেন।
            </p>

            <div className="mt-8 rounded-2xl bg-muted/50 p-6">
              <p className="font-semibold">
                দ্রুত উত্তর পেতে
              </p>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                জরুরি প্রয়োজনে সরাসরি আমাদের অফিসে ফোন করুন।
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border bg-background p-6 shadow-sm md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium"
                >
                  নাম *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="আপনার নাম"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-sm font-medium"
                >
                  ফোন নম্বর *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mt-5 space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium"
              >
                ইমেইল
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Subject */}
            <div className="mt-5 space-y-2">
              <label
                htmlFor="subject"
                className="text-sm font-medium"
              >
                বিষয়
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="আপনার বার্তার বিষয়"
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Message */}
            <div className="mt-5 space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium"
              >
                আপনার বার্তা *
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="আপনার বার্তা লিখুন..."
                className="w-full resize-none rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 h-12 w-full rounded-xl"
            >
              {isSubmitting ? "পাঠানো হচ্ছে..." : "বার্তা পাঠান"}

              {!isSubmitting && (
                <Send className="ml-2 h-4 w-4" />
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}