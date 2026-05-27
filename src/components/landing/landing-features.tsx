import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, BadgeCheck, ShieldCheck, Headphones, Laptop2, Globe } from "lucide-react";

const icons = [Zap, BadgeCheck, ShieldCheck, Headphones, Laptop2, Globe];
const keys = ["fast", "verified", "secure", "support", "digital", "global"] as const;

export default function LandingFeatures() {
    const t = useTranslations("landing.features");

    return (
        <section
            id="features"
            className="py-24 px-4 md:px-6 bg-xdl-deeper relative overflow-hidden"
        >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-75 bg-xdl-violet/5 blur-[80px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-widest text-xdl-violet/70">
                        {t("preTitle")}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-xdl-text">
                        {t("title")}
                    </h2>
                    <p className="text-xdl-text/50 max-w-lg mx-auto text-sm">
                        {t("subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {keys.map((key, i) => {
                        const Icon = icons[i];
                        return (
                            <Card
                                key={key}
                                className="bg-xdl-card/50 border-xdl-cyan/10 backdrop-blur-sm hover:border-xdl-cyan/30 hover:shadow-xl hover:shadow-xdl-cyan/5 hover:-translate-y-0.5 transition-all group cursor-default"
                            >
                                <CardContent className="p-6 space-y-3">
                                    <div className="w-10 h-10 rounded-xl bg-xdl-cyan/8 border border-xdl-cyan/20 flex items-center justify-center group-hover:bg-xdl-cyan/15 group-hover:border-xdl-cyan/40 transition-all">
                                        <Icon className="w-5 h-5 text-xdl-cyan" />
                                    </div>
                                    <h3 className="font-semibold text-xdl-text group-hover:text-xdl-cyan transition-colors text-sm">
                                        {t(`items.${key}.title`)}
                                    </h3>
                                    <p className="text-sm text-xdl-text/50 leading-relaxed">
                                        {t(`items.${key}.desc`)}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
