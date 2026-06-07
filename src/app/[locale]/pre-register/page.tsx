"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

const LICENSE_CATEGORIES = ["A", "A1", "A2", "B", "B1", "BE", "C", "C1", "CE", "D", "D1", "DE"] as const;

export default function PreRegisterPage() {
    const t = useTranslations("preRegister");
    const tApply = useTranslations("apply.categories");
    const locale = useLocale();
    const router = useRouter();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [licenseCategory, setLicenseCategory] = useState<typeof LICENSE_CATEGORIES[number] | "">("");
    const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);
    const [loadingWa, setLoadingWa] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        fetch(`/api/contact-settings/${locale}`)
            .then((r) => r.json())
            .then((data) => setWhatsappNumber(data.settings?.whatsapp ?? null))
            .catch(() => setWhatsappNumber(null))
            .finally(() => setLoadingWa(false));
    }, [locale]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!licenseCategory) {
            toast.error(t("selectCategory"));
            return;
        }

        setIsSubmitting(true);

        const categoryLabel = `${licenseCategory} — ${tApply(licenseCategory as typeof LICENSE_CATEGORIES[number])}`;
        const message =
            `Hello, I would like to register on Express Driving Licence.\n\n` +
            `Full Name: ${fullName}\n` +
            `Email: ${email}\n` +
            `Desired Licence: ${categoryLabel}\n\n` +
            `Please confirm my registration.`;

        const phone = (whatsappNumber ?? "").replace(/\D/g, "");
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        // Set cookie (1 hour) so middleware lets the user through to sign-up
        document.cookie = "xdl_pre_registered=1; path=/; max-age=3600; SameSite=Lax";

        window.open(waUrl, "_blank");
        setIsSubmitting(false);
        setSubmitted(true);
    };

    const cardClass =
        "bg-xdl-card/60 backdrop-blur-xl border border-xdl-cyan/15 rounded-2xl p-8 shadow-2xl shadow-black/40";

    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4 py-12 relative overflow-hidden">
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-xdl-violet/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 -right-32 w-96 h-96 bg-xdl-cyan/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                <Link href="/" className="flex items-center justify-center gap-2 mb-8 w-fit mx-auto">
                    <Image
                        src="/logo.jpg"
                        alt="Express Driving Licence"
                        width={36}
                        height={36}
                        className="rounded-xl object-cover"
                    />
                    <span className="font-bold text-base bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent">
                        Express Driving Licence
                    </span>
                </Link>

                <div className={cardClass}>
                    {submitted ? (
                        /* ── Success state ── */
                        <div className="text-center space-y-5">
                            <div className="flex justify-center">
                                <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-xdl-text">{t("successTitle")}</h1>
                                <p className="text-sm text-xdl-text/55 mt-2 leading-relaxed">
                                    {t("successSubtitle")}
                                </p>
                            </div>
                            <Button
                                onClick={() => router.push("/sign-up")}
                                className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity group"
                            >
                                <span className="flex items-center gap-2">
                                    {t("continueButton")}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </span>
                            </Button>
                            <Link
                                href="/"
                                className="block text-sm text-xdl-text/40 hover:text-xdl-text/70 transition-colors"
                            >
                                {t("backToHome")}
                            </Link>
                        </div>
                    ) : (
                        /* ── Form ── */
                        <>
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-4">
                                    <MessageCircle className="w-5 h-5 text-green-400" />
                                </div>
                                <h1 className="text-2xl font-bold text-xdl-text">{t("title")}</h1>
                                <p className="text-sm text-xdl-text/50 mt-1 leading-relaxed">
                                    {t("subtitle")}
                                </p>
                            </div>

                            {!loadingWa && !whatsappNumber && (
                                <div className="mb-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-300">
                                    {t("noWhatsapp")}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="fullName" className="text-xdl-text/70 text-sm">
                                        {t("fullName")}
                                    </Label>
                                    <Input
                                        id="fullName"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder={t("fullNamePlaceholder")}
                                        required
                                        disabled={isSubmitting}
                                        className="bg-xdl-deeper border-xdl-cyan/20 text-xdl-text placeholder:text-xdl-text/25 focus-visible:ring-xdl-cyan/40 focus-visible:border-xdl-cyan/50"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="email" className="text-xdl-text/70 text-sm">
                                        {t("email")}
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isSubmitting}
                                        className="bg-xdl-deeper border-xdl-cyan/20 text-xdl-text placeholder:text-xdl-text/25 focus-visible:ring-xdl-cyan/40 focus-visible:border-xdl-cyan/50"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-xdl-text/70 text-sm">{t("licenseCategory")}</Label>
                                    <Select
                                        value={licenseCategory}
                                        onValueChange={(v) => setLicenseCategory(v as typeof LICENSE_CATEGORIES[number])}
                                        disabled={isSubmitting}
                                    >
                                        <SelectTrigger className="bg-xdl-deeper border-xdl-cyan/20 text-xdl-text focus:ring-xdl-cyan/40 focus:border-xdl-cyan/50">
                                            <SelectValue placeholder={t("licenseCategoryPlaceholder")} />
                                        </SelectTrigger>
                                        <SelectContent className="bg-xdl-card border-xdl-cyan/20">
                                            {LICENSE_CATEGORIES.map((cat) => (
                                                <SelectItem
                                                    key={cat}
                                                    value={cat}
                                                    className="text-xdl-text focus:bg-xdl-cyan/10 focus:text-xdl-cyan"
                                                >
                                                    {cat} — {tApply(cat)}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting || (!loadingWa && !whatsappNumber)}
                                    className="w-full bg-linear-to-r from-green-500 to-green-600 text-white font-bold hover:opacity-90 transition-opacity group mt-2"
                                >
                                    {isSubmitting ? (
                                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <MessageCircle className="w-4 h-4" />
                                            {t("submitButton")}
                                        </span>
                                    )}
                                </Button>
                            </form>

                            <p className="text-center text-sm text-xdl-text/40 mt-6">
                                {t("alreadyHaveAccount")}{" "}
                                <Link
                                    href="/sign-in"
                                    className="text-xdl-cyan hover:text-xdl-cyan/80 transition-colors font-medium"
                                >
                                    {t("signInLink")}
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
