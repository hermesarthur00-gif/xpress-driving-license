import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Mail, MessageCircle, ArrowRight, Phone } from "lucide-react";
import {
    IconBrandTiktok,
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandWhatsapp,
} from "@tabler/icons-react";

type Props = { params: Promise<{ locale: string }> };

const LOCALE_META: Record<string, { flag: string; country: string }> = {
    en: { flag: "🇬🇧", country: "United Kingdom" },
    fr: { flag: "🇫🇷", country: "France" },
    de: { flag: "🇩🇪", country: "Germany" },
    it: { flag: "🇮🇹", country: "Italy" },
    pt: { flag: "🇵🇹", country: "Portugal" },
    es: { flag: "🇪🇸", country: "Spain" },
    nl: { flag: "🇳🇱", country: "Netherlands" },
    pl: { flag: "🇵🇱", country: "Poland" },
    be: { flag: "🇧🇪", country: "Belgium" },
    ch: { flag: "🇨🇭", country: "Switzerland" },
};

export async function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "contact.meta" });
    return { title: t("title") };
}

export default async function ContactPage({ params }: Props) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
        notFound();
    }

    setRequestLocale(locale);

    const t = await getTranslations("contact");

    const raw = await prisma.contactSettings.findUnique({
        where: { locale },
        select: {
            whatsapp: true,
            email: true,
            tiktok: true,
            facebook: true,
            instagram: true,
        },
    });

    const contact = raw ?? {
        whatsapp: null,
        email: "contact@xpressdrivinglicense.com",
        tiktok: null,
        facebook: null,
        instagram: null,
    };

    const meta = LOCALE_META[locale] ?? {
        flag: "🌍",
        country: locale.toUpperCase(),
    };

    const socialLinks = [
        contact.facebook && {
            href: contact.facebook,
            label: "Facebook",
            icon: IconBrandFacebook,
            color: "text-blue-400",
            bg: "bg-blue-500/10 border-blue-500/20 hover:border-blue-400/50",
        },
        contact.instagram && {
            href: contact.instagram,
            label: "Instagram",
            icon: IconBrandInstagram,
            color: "text-pink-400",
            bg: "bg-pink-500/10 border-pink-500/20 hover:border-pink-400/50",
        },
        contact.tiktok && {
            href: contact.tiktok,
            label: "TikTok",
            icon: IconBrandTiktok,
            color: "text-white",
            bg: "bg-zinc-800/60 border-zinc-700/40 hover:border-zinc-500/60",
        },
    ].filter(Boolean) as {
        href: string;
        label: string;
        icon: React.ElementType;
        color: string;
        bg: string;
    }[];

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />

            <main className="flex-1 pt-28 pb-24 px-4 md:px-6">
                <div className="max-w-4xl mx-auto space-y-20">
                    {/* Hero */}
                    <section className="text-center space-y-5">
                        <Badge
                            variant="outline"
                            className="border-xdl-cyan/40 text-xdl-cyan bg-xdl-cyan/5 text-[10px] px-3 py-1"
                        >
                            <Phone className="w-3 h-3 mr-1.5" />
                            {t("hero.badge")}
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-xdl-text">
                            {t("hero.title")} {meta.flag} {meta.country}
                        </h1>
                        <p className="text-base md:text-lg text-xdl-text/55 leading-relaxed max-w-xl mx-auto">
                            {t("hero.subtitle")}
                        </p>
                    </section>

                    {/* Contact cards */}
                    <section className="grid md:grid-cols-2 gap-5">
                        {/* WhatsApp */}
                        {contact.whatsapp && (
                            <a
                                href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col gap-4 p-6 rounded-2xl bg-xdl-card border border-xdl-cyan/10 hover:border-emerald-400/30 hover:bg-emerald-500/5 transition-all duration-200"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                        <IconBrandWhatsapp
                                            className="w-6 h-6 text-emerald-400"
                                            stroke={1.5}
                                        />
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/40">
                                            {t("whatsapp")}
                                        </p>
                                        <p className="text-sm font-semibold text-xdl-text group-hover:text-emerald-400 transition-colors">
                                            {contact.whatsapp}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-xs text-xdl-text/40">
                                    {t("whatsappDesc")}
                                </p>
                            </a>
                        )}

                        {/* Email */}
                        <a
                            href={`mailto:${contact.email}`}
                            className="group flex flex-col gap-4 p-6 rounded-2xl bg-xdl-card border border-xdl-cyan/10 hover:border-xdl-cyan/30 hover:bg-xdl-cyan/5 transition-all duration-200"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-xdl-cyan" />
                                </div>
                                <div>
                                    <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/40">
                                        {t("email")}
                                    </p>
                                    <p className="text-sm font-semibold text-xdl-text group-hover:text-xdl-cyan transition-colors break-all">
                                        {contact.email}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs text-xdl-text/40">
                                {t("emailDesc")}
                            </p>
                        </a>
                    </section>

                    {/* Social media */}
                    {socialLinks.length > 0 && (
                        <section className="space-y-6">
                            <div className="text-center space-y-1">
                                <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/30">
                                    {t("social")}
                                </p>
                                <h2 className="text-xl font-bold text-xdl-text">
                                    {t("socialTitle")}
                                </h2>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                {socialLinks.map(
                                    ({
                                        href,
                                        label,
                                        icon: Icon,
                                        color,
                                        bg,
                                    }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all duration-200 ${bg}`}
                                        >
                                            <Icon
                                                className={`w-5 h-5 ${color}`}
                                                stroke={1.5}
                                            />
                                            <span
                                                className={`text-sm font-medium ${color}`}
                                            >
                                                {label}
                                            </span>
                                        </a>
                                    ),
                                )}
                            </div>
                        </section>
                    )}

                    {/* CTA */}
                    <section className="relative rounded-3xl overflow-hidden border border-xdl-cyan/20 bg-xdl-card p-10 text-center space-y-6">
                        <div className="absolute inset-0 bg-linear-to-br from-xdl-cyan/5 via-transparent to-xdl-violet/5 pointer-events-none" />
                        <h2 className="text-2xl md:text-3xl font-bold text-xdl-text relative">
                            {t("cta.title")}
                        </h2>
                        <p className="text-xdl-text/50 max-w-md mx-auto relative text-sm">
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
