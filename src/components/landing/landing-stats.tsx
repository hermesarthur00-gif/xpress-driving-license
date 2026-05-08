import { useTranslations } from "next-intl";

export default function LandingStats() {
    const t = useTranslations("landing.stats");

    const stats = [
        { value: t("licenses"),  label: t("licensesLabel") },
        { value: t("success"),   label: t("successLabel") },
        { value: t("rating"),    label: t("ratingLabel") },
        { value: t("countries"), label: t("countriesLabel") },
    ];

    return (
        <section className="py-16 px-4 md:px-6 bg-linear-to-b from-xdl-deeper to-xdl-dark">
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-xdl-cyan/10 rounded-2xl overflow-hidden border border-xdl-cyan/10">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="bg-xdl-deeper px-6 py-8 text-center hover:bg-xdl-card/50 transition-colors"
                        >
                            <p className="text-3xl md:text-4xl font-bold bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent">
                                {stat.value}
                            </p>
                            <p className="text-xs text-xdl-text/45 mt-2 uppercase tracking-wider font-mono">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
