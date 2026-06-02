"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import UserMenu from "@/components/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";

export default function LandingHeader() {
    const t = useTranslations();
    const [open, setOpen] = useState(false);

    const navLinks = [
        { label: t("nav.howItWorks"), href: "/#how-it-works" },
        { label: t("nav.features"), href: "/#features" },
        { label: t("nav.testimonials"), href: "/#testimonials" },
        { label: t("nav.faq"), href: "/#faq" },
        { label: t("nav.about"), href: "/about" },
        { label: t("nav.contact"), href: "/contact" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-xdl-dark/70 border-b border-xdl-cyan/10">
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <Image
                        src="/logo.jpg"
                        alt="Express Driving Licence"
                        width={28}
                        height={28}
                        className="object-cover"
                    />
                    <span className="font-bold text-sm tracking-tight bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent hidden sm:block">
                        Express Driving Licence
                    </span>
                    <span className="font-bold text-sm tracking-tight bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent sm:hidden">
                        XDL
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navLinks.map((link) =>
                        link.href.startsWith("/") ? (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm text-xdl-text/60 hover:text-xdl-cyan transition-colors"
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-xdl-text/60 hover:text-xdl-cyan transition-colors"
                            >
                                {link.label}
                            </a>
                        ),
                    )}
                </nav>

                {/* Right actions */}
                <div className="flex items-center gap-2 shrink-0">
                    <SignedOut>
                        <Link href="/sign-in">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xdl-text/70 hover:text-xdl-text hover:bg-white/5 hidden sm:flex"
                            >
                                {t("common.signIn")}
                            </Button>
                        </Link>
                        <Link href="/sign-up">
                            <Button
                                size="sm"
                                className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-semibold hover:opacity-90 transition-opacity"
                            >
                                {t("nav.apply")}
                            </Button>
                        </Link>
                    </SignedOut>

                    <SignedIn>
                        <Link href="/dashboard">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xdl-text/70 hover:text-xdl-text hover:bg-white/5 hidden sm:flex"
                            >
                                {t("nav.dashboard")}
                            </Button>
                        </Link>
                        <UserMenu />
                    </SignedIn>

                    {/* Mobile menu */}
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-xdl-text/70 hover:text-xdl-text hover:bg-white/5"
                            >
                                <Menu className="w-5 h-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="bg-xdl-deeper border-xdl-cyan/10 w-64"
                        >
                            <div className="flex flex-col gap-6 pt-8">
                                <div className="flex items-center gap-2">
                                    <Image
                                        src="/logo.jpg"
                                        alt="Express Driving Licence"
                                        width={28}
                                        height={28}
                                        className="rounded-lg object-cover"
                                    />
                                    <span className="font-bold text-sm text-xdl-text">
                                        Express Driving Licence
                                    </span>
                                </div>
                                <nav className="flex flex-col gap-1">
                                    {navLinks.map((link) =>
                                        link.href.startsWith("/") ? (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                className="px-3 py-2 rounded-lg text-sm text-xdl-text/70 hover:text-xdl-cyan hover:bg-xdl-cyan/5 transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        ) : (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                className="px-3 py-2 rounded-lg text-sm text-xdl-text/70 hover:text-xdl-cyan hover:bg-xdl-cyan/5 transition-colors"
                                            >
                                                {link.label}
                                            </a>
                                        ),
                                    )}
                                </nav>
                                <div className="flex flex-col gap-2 pt-2 border-t border-xdl-cyan/10">
                                    <SignedOut>
                                        <Link
                                            href="/sign-in"
                                            onClick={() => setOpen(false)}
                                        >
                                            <Button
                                                variant="ghost"
                                                className="w-full justify-start text-xdl-text/70"
                                            >
                                                {t("common.signIn")}
                                            </Button>
                                        </Link>
                                        <Link
                                            href="/sign-up"
                                            onClick={() => setOpen(false)}
                                        >
                                            <Button className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-semibold">
                                                {t("nav.apply")}
                                            </Button>
                                        </Link>
                                    </SignedOut>
                                    <SignedIn>
                                        <Link
                                            href="/dashboard"
                                            onClick={() => setOpen(false)}
                                        >
                                            <Button
                                                variant="ghost"
                                                className="w-full justify-start text-xdl-text/70"
                                            >
                                                {t("nav.dashboard")}
                                            </Button>
                                        </Link>
                                    </SignedIn>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
