"use client";

import { useUser, useClerk } from "@clerk/nextjs";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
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
    const { user } = useUser();
    const { signOut } = useClerk();
    const t = useTranslations("common");
    const router = useRouter();

    if (!user) return null;

    const initials = [user.firstName?.[0], user.lastName?.[0]]
        .filter(Boolean)
        .join("")
        .toUpperCase();
    const displayName = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "";
    const email = user.primaryEmailAddress?.emailAddress ?? "";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-xdl-cyan/50">
                    <Avatar className="border border-xdl-cyan/30">
                        <AvatarImage src={user.imageUrl} alt={displayName} />
                        <AvatarFallback className="bg-gradient-to-br from-xdl-cyan to-xdl-violet text-black text-xs font-bold">
                            {initials || "?"}
                        </AvatarFallback>
                    </Avatar>
                    <ChevronDown className="w-3.5 h-3.5 text-xdl-text/40" />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56 bg-xdl-deeper border-xdl-cyan/10">
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-0.5">
                        <p className="text-sm font-medium text-xdl-text truncate">
                            {displayName}
                        </p>
                        <p className="text-xs text-xdl-text/45 truncate">{email}</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-xdl-cyan/10" />
                <DropdownMenuItem
                    className="text-xdl-text/70 hover:text-red-400 focus:text-red-400 cursor-pointer"
                    onClick={() => signOut(() => router.push("/"))}
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    {t("signOut")}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
