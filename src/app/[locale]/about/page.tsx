import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ArrowRight,
    CheckCircle,
    ShieldCheck,
    Users,
    Globe,
    Award,
} from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "about.meta" });
    return { title: t("title") };
}

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations("about");

    const stats = [
        { value: "50k+", label: t("stats.licences"), icon: Award },
        { value: "28",   label: t("stats.countries"), icon: Globe },
        { value: "98%",  label: t("stats.success"),   icon: CheckCircle },
    ];

    const values = [
        {
            icon: Award,
            title: t("values.official.title"),
            desc:  t("values.official.desc"),
            color: "text-xdl-cyan",
            bg:    "bg-xdl-cyan/10 border-xdl-cyan/20",
        },
        {
            icon: ShieldCheck,
            title: t("values.secure.title"),
            desc:  t("values.secure.desc"),
            color: "text-xdl-violet",
            bg:    "bg-xdl-violet/10 border-xdl-violet/20",
        },
        {
            icon: Users,
            title: t("values.human.title"),
            desc:  t("values.human.desc"),
            color: "text-emerald-400",
            bg:    "bg-emerald-400/10 border-emerald-400/20",
        },
    ];

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />

            <main className="flex-1 pt-24 pb-20 px-4 md:px-6">
                <div className="max-w-4xl mx-auto space-y-24">

                    {/* Hero */}
                    <section className="text-center space-y-6">
                        <Badge
                            variant="outline"
                            className="border-xdl-cyan/40 text-xdl-cyan bg-xdl-cyan/5 text-[10px] px-3 py-1"
                        >
                            <CheckCircle className="w-3 h-3 mr-1.5" />
                            {t("hero.badge")}
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-xdl-text">
                            {t("hero.title")}{" "}
                            <span className="bg-linear-to-r from-xdl-cyan via-xdl-violet to-xdl-cyan bg-clip-text text-transparent xdl-gradient-animated">
                                {t("hero.titleHighlight")}
                            </span>
                        </h1>
                        <p className="text-base md:text-lg text-xdl-text/55 leading-relaxed max-w-2xl mx-auto">
                            {t("hero.subtitle")}
                        </p>
                    </section>

                    {/* Stats */}
                    <section className="grid grid-cols-3 gap-6">
                        {stats.map(({ value, label, icon: Icon }) => (
                            <div
                                key={label}
                                className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-xdl-card border border-xdl-cyan/10"
                            >
                                <div className="w-10 h-10 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-xdl-cyan" />
                                </div>
                                <p className="text-3xl font-bold text-xdl-cyan">{value}</p>
                                <p className="text-xs text-xdl-text/45 leading-snug">{label}</p>
                            </div>
                        ))}
                    </section>

                    {/* Mission */}
                    <section className="space-y-6">
                        <div className="space-y-1">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("mission.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("mission.title")}
                            </h2>
                        </div>
                        <p className="text-xdl-text/60 leading-relaxed text-base md:text-lg border-l-2 border-xdl-cyan/30 pl-5">
                            {t("mission.body")}
                        </p>
                    </section>

                    {/* Values */}
                    <section className="space-y-8">
                        <div className="space-y-1">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("values.label")}
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {values.map(({ icon: Icon, title, desc, color, bg }) => (
                                <div
                                    key={title}
                                    className="p-6 rounded-2xl bg-xdl-card border border-xdl-cyan/10 space-y-4"
                                >
                                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${bg}`}>
                                        <Icon className={`w-5 h-5 ${color}`} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="font-semibold text-xdl-text">{title}</h3>
                                        <p className="text-sm text-xdl-text/50 leading-relaxed">{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="relative rounded-3xl overflow-hidden border border-xdl-cyan/20 bg-xdl-card p-10 text-center space-y-6">
                        <div className="absolute inset-0 bg-linear-to-br from-xdl-cyan/5 via-transparent to-xdl-violet/5 pointer-events-none" />
                        <h2 className="text-2xl md:text-3xl font-bold text-xdl-text relative">
                            {t("cta.title")}
                        </h2>
                        <p className="text-xdl-text/50 max-w-xl mx-auto relative">
                            {t("cta.subtitle")}
                        </p>
                        <Link href="/sign-up" className="relative inline-block">
                            <Button
                                size="lg"
                                className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-all group"
                            >
                                {t("cta.button")}
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                            </Button>
                        </Link>
                    </section>

                </div>
            </main>

            <LandingFooter />
        </div>
    );
}
