"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";

function Stars({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                        i < count ? "fill-yellow-400 text-yellow-400" : "text-xdl-text/20"
                    }`}
                />
            ))}
        </div>
    );
}

const avatarGradients = [
    "from-xdl-cyan to-xdl-violet",
    "from-xdl-violet to-xdl-cyan",
    "from-blue-500 to-cyan-400",
    "from-violet-500 to-blue-500",
    "from-emerald-500 to-teal-400",
    "from-orange-400 to-red-500",
    "from-pink-500 to-rose-400",
    "from-xdl-cyan to-xdl-violet",
];

export default function LandingTestimonials() {
    const t = useTranslations("landing.testimonials");
    const items = [1, 2, 3, 4, 5, 6, 7, 8] as const;
    return (
        <section id="testimonials" className="py-24 px-4 md:px-6 bg-xdl-dark">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                        {t("preTitle")}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-xdl-text">
                        {t("title")}
                    </h2>
                    <p className="text-xdl-text/50 max-w-lg mx-auto text-sm">
                        {t("subtitle")}
                    </p>
                </div>

                <Carousel
                    opts={{ align: "start", loop: true }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {items.map((num, i) => {
                            const name: string = t(`items.${num}.name`);
                            const initials = name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                                .slice(0, 2);

                            return (
                                <CarouselItem key={num} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                    <Card className="bg-xdl-card/50 border-xdl-cyan/10 backdrop-blur-sm hover:border-xdl-cyan/25 hover:shadow-lg hover:shadow-xdl-cyan/5 transition-all h-full">
                                        <CardContent className="p-6 flex flex-col gap-4 h-full">
                                            <Stars count={5} />
                                            <p className="text-sm text-xdl-text/65 leading-relaxed flex-1">
                                                &ldquo;{t(`items.${num}.text`)}&rdquo;
                                            </p>
                                            <div className="flex items-center gap-3 pt-2 border-t border-xdl-text/5">
                                                <div
                                                    className={`w-10 h-10 rounded-full bg-linear-to-br ${avatarGradients[i]} flex items-center justify-center text-black font-bold text-sm shrink-0`}
                                                >
                                                    {initials}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-xdl-text">
                                                        {name}
                                                    </p>
                                                    <p className="text-xs text-xdl-text/40">
                                                        {t(`items.${num}.location`)}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>
                    <div className="flex justify-center gap-4 mt-8">
                        <CarouselPrevious className="relative left-0 top-0 translate-y-0 border-xdl-cyan/30 text-xdl-text/60 hover:border-xdl-cyan hover:text-xdl-cyan hover:bg-xdl-cyan/10" />
                        <CarouselNext className="relative right-0 top-0 translate-y-0 border-xdl-cyan/30 text-xdl-text/60 hover:border-xdl-cyan hover:text-xdl-cyan hover:bg-xdl-cyan/10" />
                    </div>
                </Carousel>
            </div>
        </section>
    );
}
