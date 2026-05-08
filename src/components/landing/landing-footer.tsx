import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Zap, Mail } from "lucide-react";

export default function LandingFooter() {
    const t = useTranslations("landing.footer");
    const year = new Date().getFullYear();

    const navLinks = [
        { label: "How It Works",  href: "#how-it-works" },
        { label: "Features",      href: "#features" },
        { label: "Testimonials",  href: "#testimonials" },
        { label: "FAQ",           href: "#faq" },
    ];

    return (
        <footer className="bg-xdl-dark border-t border-xdl-cyan/10 py-12 px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-10 mb-10">
                    {/* Brand */}
                    <div className="space-y-3">
                        <Link href="/" className="flex items-center gap-2 w-fit">
                            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-xdl-cyan to-xdl-violet flex items-center justify-center">
                                <Zap className="w-4 h-4 text-black fill-black" />
                            </div>
                            <span className="font-bold text-sm bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent">
                                Express Driving Licence
                            </span>
                        </Link>
                        <p className="text-xs text-xdl-text/40 leading-relaxed max-w-xs">
                            {t("tagline")}
                        </p>
                    </div>

                    {/* Quick links */}
                    <div className="space-y-3">
                        <p className="text-xs font-mono uppercase tracking-widest text-xdl-text/30">
                            {t("links")}
                        </p>
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm text-xdl-text/45 hover:text-xdl-cyan transition-colors w-fit"
                                >
                                    {link.label}
                                </a>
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
                        <div className="flex gap-4 pt-1">
                            <a href="#" className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors">
                                {t("privacy")}
                            </a>
                            <a href="#" className="text-xs text-xdl-text/30 hover:text-xdl-text/60 transition-colors">
                                {t("terms")}
                            </a>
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
