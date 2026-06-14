"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Link2,
    Users,
    FileText,
    Phone,
    Banknote,
    Building2,
    ChevronRight,
    Menu,
    LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

const navItems = [
    { label: "Dashboard",          href: "/admin",               icon: LayoutDashboard },
    { label: "Pages de paiement",  href: "/admin/payment-pages", icon: Link2 },
    { label: "Licence Requests",   href: "/admin/license-requests", icon: FileText },
    { label: "Paiements",          href: "/admin/payments",      icon: Banknote },
    { label: "Virement bancaire",  href: "/admin/bank-transfer", icon: Building2 },
    { label: "Contact",            href: "/admin/contact-settings", icon: Phone },
    { label: "Utilisateurs",       href: "/sign-up",             icon: Users },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = authClient.useSession();

    const user = session?.user;
    const initials = user?.name
        ?.split(" ")
        .map((p: string) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() ?? "A";

    const handleSignOut = async () => {
        await authClient.signOut();
        router.push("/");
    };

    return (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 px-6 shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-xdl-deeper">
                    <span className="text-sm font-bold text-xdl-cyan">
                        XDL
                    </span>
                </div>
                <span className="font-semibold text-lg tracking-tight">
                    Express DL
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                {navItems.map((item) => {
                    const isActive =
                        item.href === "/admin"
                            ? pathname === "/admin"
                            : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onNavigate}
                            className={cn(
                                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                                isActive
                                    ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50"
                                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50",
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "h-4 w-4 shrink-0 transition-colors",
                                    isActive
                                        ? "text-zinc-900 dark:text-zinc-50"
                                        : "text-zinc-500 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-50",
                                )}
                            />
                            <span className="flex-1">{item.label}</span>
                            {isActive && (
                                <ChevronRight className="h-3 w-3 text-zinc-400 dark:text-zinc-500" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 p-4 shrink-0">
                <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-zinc-200 dark:bg-zinc-700 text-xs font-bold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50 truncate">
                            {user?.name ?? "Admin"}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            {user?.email ?? ""}
                        </p>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="text-zinc-400 hover:text-red-500 transition-colors shrink-0"
                        title="Se déconnecter"
                    >
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export function AdminSidebar() {
    return (
        <aside className="hidden lg:flex h-screen w-64 flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shrink-0">
            <SidebarContent />
        </aside>
    );
}

export function AdminSidebarMobileTrigger() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Ouvrir le menu"
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
                <SidebarContent onNavigate={() => setOpen(false)} />
            </SheetContent>
        </Sheet>
    );
}
