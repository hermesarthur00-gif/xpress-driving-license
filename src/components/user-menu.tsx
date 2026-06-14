"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut } from "lucide-react";

export default function UserMenu() {
    const { data: session } = authClient.useSession();
    const t = useTranslations("common");
    const router = useRouter();

    if (!session) return null;

    const user = session.user;
    const nameParts = user.name?.split(" ") ?? [];
    const initials = nameParts
        .map((p: string) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "?";
    const displayName = user.name ?? user.email ?? "";
    const email = user.email ?? "";

    const handleSignOut = async () => {
        await authClient.signOut();
        router.push("/");
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-xdl-cyan/50">
                    <Avatar className="border border-xdl-cyan/30">
                        <AvatarImage src={user.image ?? undefined} alt={displayName} />
                        <AvatarFallback className="bg-linear-to-br from-xdl-cyan to-xdl-violet text-black text-xs font-bold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                    <ChevronDown className="w-3.5 h-3.5 text-xdl-text/40" />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56 bg-xdl-deeper border-xdl-cyan/10">
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-0.5">
                        <p className="text-sm font-medium text-xdl-text truncate">{displayName}</p>
                        <p className="text-xs text-xdl-text/45 truncate">{email}</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-xdl-cyan/10" />
                <DropdownMenuItem
                    className="text-xdl-text/70 hover:text-red-400 focus:text-red-400 cursor-pointer"
                    onClick={handleSignOut}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    {t("signOut")}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
