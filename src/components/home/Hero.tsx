import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";

export function Hero() {
    return (
        <section className="container-common overflow-hidden py-8 md:py-16">
            <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
                
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                    
                    {/* Admission Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        ২০২৬ শিক্ষাবর্ষে ভর্তি চলছে
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
                        দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে
                        <span className="mt-2 block text-primary">
                            আলোকিত প্রজন্ম গড়ি
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0 md:text-lg">
                        কুরআন-সুন্নাহর শিক্ষার পাশাপাশি আধুনিক জ্ঞান,
                        নৈতিকতা ও মানবিক মূল্যবোধের মাধ্যমে আপনার সন্তানকে
                        গড়ে তুলুন একটি সুন্দর ভবিষ্যতের জন্য।
                    </p>

                    {/* Actions */}
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                        <Button
                            size="lg"
                            className="h-12 w-full rounded-xl px-6 sm:w-auto"
                        >
                            ভর্তি তথ্য দেখুন
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            className="h-12 w-full rounded-xl px-6 sm:w-auto"
                        >
                            আমাদের সম্পর্কে
                        </Button>
                    </div>

                    {/* Small Trust Info */}
                    <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>

                        <div className="text-left">
                            <p className="text-sm font-semibold">
                                জ্ঞান • নৈতিকতা • আদর্শ
                            </p>
                            <p className="text-xs text-muted-foreground">
                                সুন্দর ভবিষ্যতের প্রত্যয়ে
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="flex-1">
                    <div className="relative mx-auto max-w-md">
                        
                        {/* Main Image */}
                        <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-primary/10 shadow-xl">
                            <img
                                src="/images/hero.webp"
                                alt="মাদরাসার শিক্ষার্থীরা"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Floating Card */}
                        <div className="absolute -bottom-4 left-4 rounded-2xl bg-background px-4 py-3 shadow-lg ring-1 ring-border sm:left-6">
                            <p className="text-xs text-muted-foreground">
                                আমাদের লক্ষ্য
                            </p>
                            <p className="text-sm font-bold">
                                আদর্শ মানুষ গড়ে তোলা
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="mt-12 flex justify-center md:hidden">
                <ChevronDown className="h-5 w-5 animate-bounce text-muted-foreground" />
            </div>
        </section>
    );
}