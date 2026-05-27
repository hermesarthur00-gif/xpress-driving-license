import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import {
    ClipboardList,
    ScanSearch,
    Settings2,
    PackageCheck,
} from "lucide-react";

const stepIcons = [ClipboardList, ScanSearch, Settings2, PackageCheck];

export default function LandingHowItWorks() {
    const t = useTranslations("landing.howItWorks");
    const steps = [1, 2, 3] as const;

    return (
        <section
            id="how-it-works"
            className="py-24 px-4 md:px-6 bg-linear-to-b from-xdl-dark to-xdl-deeper"
        >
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

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {/* Connector line (desktop) */}
                    <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-xdl-cyan/15 to-transparent" />

                    {steps.map((step, i) => {
                        const Icon = stepIcons[i];
                        const isEven = i % 2 === 1;
                        return (
                            <Card
                                key={step}
                                className="relative bg-xdl-card/60 border-xdl-cyan/15 backdrop-blur-sm hover:border-xdl-cyan/40 hover:shadow-lg hover:shadow-xdl-cyan/5 hover:-translate-y-0.5 transition-all group"
                            >
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex items-start justify-between">
                                        <div
                                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                                                isEven
                                                    ? "bg-linear-to-br from-xdl-violet to-xdl-cyan"
                                                    : "bg-linear-to-br from-xdl-cyan to-xdl-violet"
                                            }`}
                                        >
                                            <Icon className="w-5 h-5 text-black" />
                                        </div>
                                        <span className="text-5xl font-bold text-xdl-text/5 font-mono select-none">
                                            {step}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-xdl-text mb-1 text-sm">
                                            {t(`steps.${step}.title`)}
                                        </h3>
                                        <p className="text-sm text-xdl-text/50 leading-relaxed">
                                            {t(`steps.${step}.desc`)}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
