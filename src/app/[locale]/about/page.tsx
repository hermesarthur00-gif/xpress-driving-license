import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Globe, Award } from "lucide-react";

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
        { value: "28", label: t("stats.countries"), icon: Globe },
        { value: "98%", label: t("stats.success"), icon: CheckCircle },
    ];

    const s3Items = Object.values(t.raw("s3.items") as Record<string, string>);
    const s5Items = Object.values(
        t.raw("s5.items") as Record<string, { title: string; desc: string }>,
    );

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />

            <main className="flex-1 pt-24 pb-20 px-4 md:px-6">
                <div className="max-w-5xl mx-auto space-y-28">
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
                                <p className="text-3xl font-bold text-xdl-cyan">
                                    {value}
                                </p>
                                <p className="text-xs text-xdl-text/45 leading-snug">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </section>

                    {/* S1 — Who We Are: text left, image right */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-5">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s1.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s1.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s1.body")}
                            </p>
                        </div>
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                            <Image
                                src="/about1.jpg"
                                alt={t("s1.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </section>

                    {/* S2 — Mission: image left, text right */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden order-2 md:order-1">
                            <Image
                                src="/about2.jpg"
                                alt={t("s2.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-5 order-1 md:order-2">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s2.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s2.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s2.body")}
                            </p>
                        </div>
                    </section>

                    {/* S3 — What We Do: text left, image right */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-5">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s3.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s3.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s3.body")}
                            </p>
                            <ul className="space-y-2">
                                {s3Items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2.5"
                                    >
                                        <CheckCircle className="w-4 h-4 text-xdl-cyan mt-0.5 shrink-0" />
                                        <span className="text-sm text-xdl-text/60 leading-relaxed">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                            <Image
                                src="/about3.jpg"
                                alt={t("s3.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </section>

                    {/* S4 — Vision: image left, text right */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden order-2 md:order-1">
                            <Image
                                src="/about4.jpg"
                                alt={t("s4.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-5 order-1 md:order-2">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s4.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s4.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s4.body")}
                            </p>
                        </div>
                    </section>

                    {/* S5 — Values: text + cards left, image right */}
                    <section className="grid md:grid-cols-2 gap-12 items-start">
                        <div className="space-y-5">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s5.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s5.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s5.body")}
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {s5Items.map((item) => (
                                    <div
                                        key={item.title}
                                        className="p-4 rounded-xl bg-xdl-card border border-xdl-cyan/10 space-y-1"
                                    >
                                        <p className="text-sm font-semibold text-xdl-cyan">
                                            {item.title}
                                        </p>
                                        <p className="text-xs text-xdl-text/50 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
                            <Image
                                src="/about5.jpg"
                                alt={t("s5.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </section>

                    {/* S6 — Experience: image left, text right */}
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-4/3 rounded-2xl overflow-hidden order-2 md:order-1">
                            <Image
                                src="/about6.jpg"
                                alt={t("s6.title")}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-5 order-1 md:order-2">
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">
                                {t("s6.label")}
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-xdl-text">
                                {t("s6.title")}
                            </h2>
                            <p className="text-xdl-text/60 leading-relaxed">
                                {t("s6.body")}
                            </p>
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
