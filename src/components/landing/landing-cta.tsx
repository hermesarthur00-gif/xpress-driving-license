import { useTranslations } from "next-intl";
import NextLink from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LandingCTA() {
    const t = useTranslations("landing.cta");

    return (
        <section className="py-24 px-4 md:px-6 bg-linear-to-b from-xdl-deeper to-xdl-dark">
            <div className="max-w-3xl mx-auto">
                <div className="relative group">
                    {/* Glow ring */}
                    <div className="absolute -inset-px bg-linear-to-r from-xdl-cyan via-xdl-violet to-xdl-cyan rounded-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 blur-sm xdl-gradient-animated" />

                    <div className="relative bg-xdl-card/80 backdrop-blur-xl border border-xdl-cyan/20 rounded-3xl py-14 px-6 md:px-12 text-center space-y-6">
                        <div className="space-y-3">
                            <h2 className="text-3xl md:text-4xl font-bold text-xdl-text">
                                {t("title")}
                            </h2>
                            <p className="text-xdl-text/55 max-w-xl mx-auto text-sm leading-relaxed">
                                {t("subtitle")}
                            </p>
                        </div>
                        <NextLink href="/sign-up">
                            <Button
                                size="lg"
                                className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 hover:shadow-2xl hover:shadow-xdl-cyan/25 transition-all group"
                            >
                                {t("button")}
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                            </Button>
                        </NextLink>
                    </div>
                </div>
            </div>
        </section>
    );
}
