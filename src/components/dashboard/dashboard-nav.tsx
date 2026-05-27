"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import UserMenu from "@/components/user-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Home, LayoutDashboard, Plus, Menu } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function DashboardNav() {
    const t = useTranslations("nav");
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const navLinks = [
        { label: t("home"), href: "/", icon: Home },
        { label: t("dashboard"), href: "/dashboard", icon: LayoutDashboard },
        { label: t("apply"), href: "/dashboard/apply", icon: Plus },
    ];

    return (
        <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-xdl-dark/80 border-b border-xdl-cyan/10">
            <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <Image
                        src="/logo.jpg"
                        alt="Express Driving Licence"
                        width={28}
                        height={28}
                        className="object-cover"
                    />
                    <span className="font-bold text-sm bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent hidden sm:block">
                        Express Driving Licence
                    </span>
                    <span className="font-bold text-sm bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent sm:hidden">
                        XDL
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden sm:flex items-center gap-1">
                    {navLinks.map(({ label, href, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors",
                                pathname === href
                                    ? "bg-xdl-cyan/10 text-xdl-cyan"
                                    : "text-xdl-text/55 hover:text-xdl-text hover:bg-white/5",
                            )}
                        >
                            <Icon className="w-3.5 h-3.5" />
                            {label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <UserMenu />

                    {/* Mobile menu */}
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild className="sm:hidden">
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
                                    {navLinks.map(
                                        ({ label, href, icon: Icon }) => (
                                            <Link
                                                key={href}
                                                href={href}
                                                onClick={() => setOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                                                    pathname === href
                                                        ? "bg-xdl-cyan/10 text-xdl-cyan"
                                                        : "text-xdl-text/70 hover:text-xdl-cyan hover:bg-xdl-cyan/5",
                                                )}
                                            >
                                                <Icon className="w-4 h-4" />
                                                {label}
                                            </Link>
                                        ),
                                    )}
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
