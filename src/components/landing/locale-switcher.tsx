"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const locales = [
    { code: "en", flag: "🇬🇧", label: "EN" },
    { code: "fr", flag: "🇫🇷", label: "FR" },
    { code: "it", flag: "🇮🇹", label: "IT" },
    { code: "pt", flag: "🇵🇹", label: "PT" },
    { code: "de", flag: "🇩🇪", label: "DE" },
    { code: "es", flag: "🇪🇸", label: "ES" },
    { code: "nl", flag: "🇳🇱", label: "NL" },
    { code: "pl", flag: "🇵🇱", label: "PL" },
];

export default function LocaleSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [, startTransition] = useTransition();

    function handleChange(value: string) {
        startTransition(() => {
            router.replace(pathname, { locale: value });
        });
    }

    const current = locales.find((l) => l.code === locale);

    return (
        <Select value={locale} onValueChange={handleChange}>
            <SelectTrigger className="w-24 h-8 bg-primary border-xdl-cyan/30 text-xdl-text text-sm hover:border-xdl-cyan/60 transition-colors focus:ring-0 focus:ring-offset-0">
                <SelectValue>
                    <span className="flex items-center gap-1.5">
                        <span>{current?.flag}</span>
                        <span className="font-mono text-xs">
                            {current?.label}
                        </span>
                    </span>
                </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-xdl-card border-xdl-cyan/20">
                {locales.map((l) => (
                    <SelectItem
                        key={l.code}
                        value={l.code}
                        className="text-xdl-text focus:bg-xdl-cyan/10 focus:text-xdl-cyan cursor-pointer"
                    >
                        <span className="flex items-center gap-2">
                            <span>{l.flag}</span>
                            <span className="font-mono text-xs">{l.label}</span>
                        </span>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
