import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Mail } from "lucide-react";
import Image from "next/image";
import {
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandWhatsapp,
} from "@tabler/icons-react";

export default function LandingFooter() {
    const t = useTranslations("landing.footer");
    const nav = useTranslations("nav");
    const year = new Date().getFullYear();

    const navLinks = [
        { label: nav("howItWorks"), href: "#how-it-works" },
        { label: nav("features"),   href: "#features" },
        { label: nav("testimonials"), href: "#testimonials" },
        { label: nav("faq"),        href: "#faq" },
        { label: nav("about"),      href: "/about" },
    ];

    const socialLinks = [
        { icon: IconBrandFacebook, href: "#", label: "Facebook" },
        { icon: IconBrandInstagram, href: "#", label: "Instagram" },
        { icon: IconBrandWhatsapp, href: "#", label: "WhatsApp" },
    ];

    return (
        <footer className="bg-xdl-dark border-t border-xdl-cyan/10 py-12 px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-10 mb-10">
                    {/* Brand */}
                    <div className="space-y-3">
                        <Link
                            href="/"
                            className="flex items-center gap-2 w-fit"
                        >
                            <Image
                                src="/logo.jpg"
                                alt="Express Driving Licence"
                                width={32}
                                height={32}
                                className="rounded-lg object-cover"
                            />
                            <span className="font-bold text-sm bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent">
                                Express Driving Licence
                            </span>
                        </Link>
                        <p className="text-xs text-xdl-text/40 leading-relaxed max-w-xs">
                            {t("tagline")}
                        </p>
                        {/* Social media */}
                        <div className="flex gap-3 pt-1">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-8 h-8 rounded-lg border border-xdl-cyan/20 flex items-center justify-center text-xdl-text/40 hover:border-xdl-cyan/60 hover:text-xdl-cyan transition-all"
                                >
                                    <Icon size={16} stroke={1.5} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="space-y-3">
                        <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/30">
                            {t("links")}
                        </p>
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm text-xdl-text/45 hover:text-xdl-cyan transition-colors w-fit"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact + legal */}
                    <div className="space-y-3">
                        <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/30">
                            {t("contact")}
                        </p>
                        <a
                            href={`mailto:${t("contactEmail")}`}
                            className="flex items-center gap-2 text-sm text-xdl-text/45 hover:text-xdl-cyan transition-colors w-fit"
                        >
                            <Mail className="w-3.5 h-3.5" />
                            {t("contactEmail")}
                        </a>
                        <div className="flex flex-col gap-2 pt-1">
                            <Link
                                href="/about"
                                className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors w-fit"
                            >
                                {t("about")}
                            </Link>
                            <Link
                                href="/legal/privacy"
                                className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors w-fit"
                            >
                                {t("privacy")}
                            </Link>
                            <Link
                                href="/legal/terms"
                                className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors w-fit"
                            >
                                {t("terms")}
                            </Link>
                            <Link
                                href="/legal/mentions"
                                className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors w-fit"
                            >
                                {t("legal")}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-xdl-cyan/10 text-center">
                    <p className="text-xs text-xdl-text/25">
                        {t("rights").replace("{year}", String(year))}
                    </p>
                </div>
            </div>
        </footer>
    );
}
