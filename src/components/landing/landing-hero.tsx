"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ArrowRight,
    CheckCircle,
    ChevronDown,
    ShieldCheck,
} from "lucide-react";

const LOCALE_TO_COUNTRY: Record<string, string> = {
    en: "uk",
    fr: "fr",
    de: "de",
    es: "es",
    it: "it",
    nl: "nl",
    pl: "pl",
    pt: "pt",
    be: "be",
    ch: "ch",
};

function subscribeMQ(cb: () => void) {
    const mq = window.matchMedia("(hover: none)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
}

function LicenseImageCard() {
    const locale = useLocale();
    const [flipped, setFlipped] = useState(false);
    const code = LOCALE_TO_COUNTRY[locale] ?? "uk";

    const isMobile = useSyncExternalStore(
        subscribeMQ,
        () => window.matchMedia("(hover: none)").matches,
        () => false,
    );

    if (isMobile) {
        return (
            <div
                className="xdl-flip-card w-full max-w-sm mx-auto cursor-pointer"
                style={{ height: "220px" }}
            >
                {/* Overlay transparent au-dessus de tout pour capturer le tap fiablement */}
                <div
                    className="absolute inset-0 z-50"
                    onTouchEnd={(e) => {
                        e.preventDefault();
                        setFlipped((prev) => !prev);
                    }}
                />
                <div
                    className="xdl-flip-inner"
                    data-flipped={flipped ? "true" : "false"}
                >
                    <div className="xdl-flip-front rounded-2xl overflow-hidden border border-xdl-cyan/30 shadow-2xl shadow-xdl-cyan/10">
                        <div className="relative w-full h-full">
                            <Image
                                src={`/licenses/${code}-front.png`}
                                alt={`${code.toUpperCase()} driving licence front`}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                    <div className="xdl-flip-back rounded-2xl overflow-hidden border border-xdl-violet/40 shadow-2xl">
                        <div className="relative w-full h-full">
                            <Image
                                src={`/licenses/${code}-back.png`}
                                alt={`${code.toUpperCase()} driving licence back`}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="xdl-flip-card w-full max-w-sm mx-auto cursor-pointer"
            style={{ height: "220px" }}
            onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setFlipped(true);
            }}
            onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setFlipped(false);
            }}
        >
            <div
                className="xdl-flip-inner"
                data-flipped={flipped ? "true" : "false"}
            >
                <div className="xdl-flip-front rounded-2xl overflow-hidden border border-xdl-cyan/30 shadow-2xl shadow-xdl-cyan/10">
                    <div className="relative w-full h-full">
                        <Image
                            src={`/licenses/${code}-front.png`}
                            alt={`${code.toUpperCase()} driving licence front`}
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>
                <div className="xdl-flip-back rounded-2xl overflow-hidden border border-xdl-violet/40 shadow-2xl">
                    <div className="relative w-full h-full">
                        <Image
                            src={`/licenses/${code}-back.png`}
                            alt={`${code.toUpperCase()} driving licence back`}
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

function LicenseCard() {
    const [flipped, setFlipped] = useState(false);

    return (
        <div
            className="xdl-flip-card w-full max-w-sm mx-auto"
            style={{ height: "220px" }}
            onMouseEnter={() => setFlipped(true)}
            onMouseLeave={() => setFlipped(false)}
        >
            <div
                className="xdl-flip-inner"
                data-flipped={flipped ? "true" : "false"}
            >
                {/* Front */}
                <div className="xdl-flip-front rounded-2xl overflow-hidden border border-xdl-cyan/30 bg-linear-to-br from-xdl-card to-xdl-deeper shadow-2xl shadow-xdl-cyan/10">
                    <div className="h-10 bg-linear-to-r from-xdl-cyan to-xdl-violet flex items-center justify-between px-4">
                        <span className="text-xs font-bold text-black tracking-widest uppercase">
                            Driving Licence
                        </span>
                        <span className="text-xs font-bold text-black">
                            🇬🇧 UK
                        </span>
                    </div>
                    <div className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] text-xdl-text/40 uppercase tracking-wider">
                                    Surname
                                </p>
                                <p className="text-sm font-bold text-xdl-text">
                                    MITCHELL
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-xdl-text/40 uppercase tracking-wider">
                                    Given Names
                                </p>
                                <p className="text-sm font-bold text-xdl-text">
                                    James Edward
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div>
                                <p className="text-[10px] text-xdl-text/40 uppercase tracking-wider">
                                    D.O.B.
                                </p>
                                <p className="text-xs text-xdl-text/80">
                                    14.03.1990
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-xdl-text/40 uppercase tracking-wider">
                                    Issued
                                </p>
                                <p className="text-xs text-xdl-text/80">
                                    01.01.2024
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-xdl-text/40 uppercase tracking-wider">
                                    Expires
                                </p>
                                <p className="text-xs text-xdl-cyan">
                                    01.01.2034
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                            <div className="flex gap-1">
                                {["A", "B", "BE", "C1"].map((cat) => (
                                    <span
                                        key={cat}
                                        className="px-1.5 py-0.5 rounded bg-xdl-cyan/10 border border-xdl-cyan/30 text-[10px] font-mono text-xdl-cyan"
                                    >
                                        {cat}
                                    </span>
                                ))}
                            </div>
                            <ShieldCheck className="w-4 h-4 text-xdl-cyan ml-auto" />
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div className="xdl-flip-back rounded-2xl overflow-hidden border border-xdl-violet/40 bg-linear-to-br from-xdl-card to-xdl-deeper shadow-2xl">
                    <div className="h-8 bg-linear-to-r from-neutral-800 to-neutral-700 mt-4" />
                    <div className="p-4 space-y-3">
                        <div className="h-8 bg-xdl-text/5 border border-xdl-text/10 rounded flex items-center px-3 gap-0.5">
                            {Array.from({ length: 36 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-0.5 rounded-full bg-xdl-text/25"
                                    style={{
                                        height: `${((i * 7) % 12) + 4}px`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-xdl-text/50">
                            <div>
                                <span className="text-xdl-cyan/70">Ref:</span>{" "}
                                EU-2024-LIC-001
                            </div>
                            <div>
                                <span className="text-xdl-cyan/70">Auth:</span>{" "}
                                UECATIS/EU/SEC
                            </div>
                            <div>
                                <span className="text-xdl-cyan/70">
                                    Issuing:
                                </span>{" "}
                                National Authority
                            </div>
                            <div>
                                <span className="text-xdl-cyan/70">
                                    Status:
                                </span>{" "}
                                <span className="text-green-400">VALID</span>
                            </div>
                        </div>
                        <p className="text-[9px] text-xdl-text/30 text-center leading-relaxed">
                            Officially registered and recognised in 28 European
                            countries. UECATIS Certified · Secure · Verified
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function LandingHero() {
    const t = useTranslations("landing.hero");

    const quickStats = [
        { value: "50k+", label: t("statClients") },
        { value: "24h/24", label: t("statAvailable") },
        { value: "100%", label: t("statVerified") },
    ];

    return (
        <section className="relative min-h-screen flex items-center pt-20 pb-20 px-4 md:px-6 bg-xdl-dark overflow-hidden">
            {/* Background glows */}
            <div className="absolute top-1/4 -left-32 w-125 h-125 bg-xdl-violet/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 -right-32 w-150 h-150 bg-xdl-cyan/6 rounded-full blur-[140px] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left */}
                    <div className="space-y-8">
                        {/* Badge + H1 — image en arrière-plan horizontal, opacité 0.5 */}
                        <div className="relative rounded-2xl overflow-hidden">
                            <Image
                                src="/about1.jpg"
                                alt=""
                                fill
                                className="object-cover object-center opacity-50"
                                priority
                                aria-hidden
                            />
                            {/* Overlay horizontal */}
                            <div className="absolute inset-0 bg-gradient-to-r from-xdl-dark/85 via-xdl-dark/60 to-xdl-dark/30 pointer-events-none" />
                            <div className="relative z-10 px-6 py-8 space-y-4">
                                <Badge
                                    variant="outline"
                                    className="border-xdl-cyan/40 text-xdl-cyan bg-xdl-cyan/5 text-[10px] px-3 py-1 w-fit"
                                >
                                    <CheckCircle className="w-3 h-3 mr-1.5" />
                                    {t("badge")}
                                </Badge>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-xdl-text">
                                    {t("title")}{" "}
                                    <span className="bg-linear-to-r from-xdl-cyan via-xdl-violet to-xdl-cyan bg-clip-text text-transparent xdl-gradient-animated">
                                        {t("titleHighlight")}
                                    </span>
                                </h1>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-base md:text-lg text-xdl-text/55 leading-relaxed max-w-lg">
                                {t("subtitle")}
                            </p>
                        </div>

                        {/* Quick stats */}
                        <div className="flex gap-4 lg:gap-8">
                            {quickStats.map((s) => (
                                <div
                                    key={s.label}
                                    className="border border-xdl-cyan/40 px-6 py-3 rounded-lg"
                                >
                                    <p className="text-xl lg:text-2xl font-bold text-xdl-cyan">
                                        {s.value}
                                    </p>
                                    <p className="text-xs text-xdl-text/45 mt-0.5">
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link href="/sign-up">
                                <Button
                                    size="lg"
                                    className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 hover:shadow-lg hover:shadow-xdl-cyan/25 transition-all group"
                                >
                                    {t("ctaPrimary")}
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                                </Button>
                            </Link>
                            <a href="#how-it-works">
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-xdl-cyan/30 text-xdl-text/80 hover:border-xdl-cyan/60 hover:bg-xdl-cyan/5 transition-all group"
                                >
                                    {t("ctaSecondary")}
                                    <ChevronDown className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                                </Button>
                            </a>
                        </div>
                    </div>

                    {/* Right — license card */}
                    <div className="relative flex items-center justify-center">
                        <div className="absolute inset-8 bg-linear-to-r from-xdl-cyan/8 to-xdl-violet/8 rounded-3xl blur-3xl xdl-glow-pulse" />
                        <div className="relative w-full max-w-sm xdl-float">
                            <LicenseImageCard />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
