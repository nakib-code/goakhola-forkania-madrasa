export function MuhtamimMessage() {
  return (
    <section className="container-common sm:py-20">
      <div className="mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          {/* Section Header */}
          <div className="mb-8 text-center sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5 sm:text-sm">
              মুহতামিমের বাণী
            </span>

            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-3xl md:text-4xl">
              জ্ঞান, আদর্শ ও নৈতিকতার সমন্বয়ে{" "}
              <span className="text-primary">সুন্দর ভবিষ্যৎ</span>
            </h2>
          </div>

          {/* Content */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            {/* Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="h-64 w-64 overflow-hidden rounded-2xl border-4 border-primary/10 shadow-sm sm:h-72 sm:w-72 md:h-80 md:w-80">
                  <img
                    src="/images/muhtamim.jpeg"
                    alt="মুহতামিম"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-full bg-primary/10 sm:-bottom-4 sm:-right-4 sm:h-32 sm:w-32" />
              </div>
            </div>

            {/* Message */}
            <div className="text-center md:text-left">
              <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                <p>
                  বিসমিল্লাহির রাহমানির রাহিম। মহান আল্লাহর অশেষ রহমতে
                  গোয়াখোলা ফোরকানিয়া মাদ্রাসা দ্বীনি ও নৈতিক শিক্ষার
                  পাশাপাশি শিক্ষার্থীদের যুগোপযোগী জ্ঞান অর্জনের সুযোগ করে
                  দিতে নিরলসভাবে কাজ করে যাচ্ছে।
                </p>

                <p>
                  আমাদের লক্ষ্য হলো শিক্ষার্থীদের সুশিক্ষিত, আদর্শবান ও
                  নৈতিকতাসম্পন্ন মানুষ হিসেবে গড়ে তোলা, যাতে তারা সমাজ ও
                  দেশের কল্যাণে গুরুত্বপূর্ণ ভূমিকা রাখতে পারে।
                </p>
              </div>

              {/* Muhtamim Info */}
              <div className="mt-6 border-t pt-5 text-center md:text-left">
                <h3 className="text-base font-semibold sm:text-lg">
                  মাওলানা [মুহতামিমের নাম]
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  মুহতামিম
                </p>

                <p className="text-xs text-muted-foreground sm:text-sm">
                  গোয়াখোলা ফোরকানিয়া মাদ্রাসা
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}