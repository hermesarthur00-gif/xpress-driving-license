"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
    MessageCircle,
    Mail,
    Save,
    Loader2,
    Globe,
} from "lucide-react";
import {
    IconBrandTiktok,
    IconBrandFacebook,
    IconBrandInstagram,
} from "@tabler/icons-react";

const LOCALES = [
    { value: "en", label: "🇬🇧 United Kingdom", flag: "🇬🇧" },
    { value: "fr", label: "🇫🇷 France", flag: "🇫🇷" },
    { value: "de", label: "🇩🇪 Germany", flag: "🇩🇪" },
    { value: "it", label: "🇮🇹 Italy", flag: "🇮🇹" },
    { value: "pt", label: "🇵🇹 Portugal", flag: "🇵🇹" },
    { value: "es", label: "🇪🇸 Spain", flag: "🇪🇸" },
    { value: "nl", label: "🇳🇱 Netherlands", flag: "🇳🇱" },
    { value: "pl", label: "🇵🇱 Poland", flag: "🇵🇱" },
    { value: "be", label: "🇧🇪 Belgium", flag: "🇧🇪" },
    { value: "ch", label: "🇨🇭 Switzerland", flag: "🇨🇭" },
];

type ContactData = {
    whatsapp: string;
    email: string;
    tiktok: string;
    facebook: string;
    instagram: string;
};

const DEFAULT: ContactData = {
    whatsapp: "",
    email: "contact@xpressdrivinglicense.com",
    tiktok: "",
    facebook: "",
    instagram: "",
};

export default function ContactSettingsPage() {
    const [selectedLocale, setSelectedLocale] = useState("en");
    const [data, setData] = useState<ContactData>(DEFAULT);
    const [isFetching, setIsFetching] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const fetchSettings = useCallback(async (locale: string) => {
        setIsFetching(true);
        try {
            const res = await fetch(`/api/admin/contact-settings/${locale}`);
            const json = await res.json();
            if (json.settings) {
                setData({
                    whatsapp: json.settings.whatsapp ?? "",
                    email: json.settings.email ?? "contact@xpressdrivinglicense.com",
                    tiktok: json.settings.tiktok ?? "",
                    facebook: json.settings.facebook ?? "",
                    instagram: json.settings.instagram ?? "",
                });
            } else {
                setData(DEFAULT);
            }
        } finally {
            setIsFetching(false);
        }
    }, []);

    useEffect(() => {
        fetchSettings(selectedLocale);
    }, [selectedLocale, fetchSettings]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const res = await fetch(`/api/admin/contact-settings/${selectedLocale}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const json = await res.json();
            if (!res.ok) throw new Error(json.error);
            toast.success("Contact settings saved!");
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Save failed");
        } finally {
            setIsSaving(false);
        }
    };

    const currentLocale = LOCALES.find((l) => l.value === selectedLocale);

    return (
        <div className="p-8">
            <div className="max-w-2xl mx-auto space-y-6">
                {/* Header */}
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Contact Settings
                    </h1>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Configure contact information displayed per country.
                    </p>
                </div>

                {/* Country selector */}
                <div className="space-y-2">
                    <Label htmlFor="locale-select">Country / Locale</Label>
                    <Select value={selectedLocale} onValueChange={setSelectedLocale}>
                        <SelectTrigger id="locale-select" className="w-full">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {LOCALES.map((l) => (
                                <SelectItem key={l.value} value={l.value}>
                                    {l.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Form */}
                <Card className="shadow-lg border-zinc-200 dark:border-zinc-800">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                                <Globe className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">
                                    {currentLocale?.label}
                                </CardTitle>
                                <CardDescription>
                                    Contact info shown to visitors on /{selectedLocale}/contact
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {isFetching ? (
                            <div className="flex items-center justify-center py-10">
                                <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* WhatsApp */}
                                <div className="space-y-2">
                                    <Label htmlFor="whatsapp" className="flex items-center gap-2">
                                        <MessageCircle className="h-4 w-4 text-emerald-500" />
                                        WhatsApp number
                                    </Label>
                                    <Input
                                        id="whatsapp"
                                        type="tel"
                                        placeholder="+44 7911 123456"
                                        value={data.whatsapp}
                                        onChange={(e) => setData((d) => ({ ...d, whatsapp: e.target.value }))}
                                        disabled={isSaving}
                                    />
                                    <p className="text-xs text-zinc-400">International format, e.g. +44 7911 123456</p>
                                </div>

                                {/* Email */}
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-blue-500" />
                                        Professional email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="contact@xpressdrivinglicense.com"
                                        value={data.email}
                                        onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))}
                                        disabled={isSaving}
                                    />
                                </div>

                                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 space-y-4">
                                    <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                                        Social media links
                                    </p>

                                    {/* TikTok */}
                                    <div className="space-y-2">
                                        <Label htmlFor="tiktok" className="flex items-center gap-2">
                                            <IconBrandTiktok className="h-4 w-4" />
                                            TikTok URL
                                        </Label>
                                        <Input
                                            id="tiktok"
                                            type="url"
                                            placeholder="https://tiktok.com/@..."
                                            value={data.tiktok}
                                            onChange={(e) => setData((d) => ({ ...d, tiktok: e.target.value }))}
                                            disabled={isSaving}
                                        />
                                    </div>

                                    {/* Facebook */}
                                    <div className="space-y-2">
                                        <Label htmlFor="facebook" className="flex items-center gap-2">
                                            <IconBrandFacebook className="h-4 w-4 text-blue-600" />
                                            Facebook URL
                                        </Label>
                                        <Input
                                            id="facebook"
                                            type="url"
                                            placeholder="https://facebook.com/..."
                                            value={data.facebook}
                                            onChange={(e) => setData((d) => ({ ...d, facebook: e.target.value }))}
                                            disabled={isSaving}
                                        />
                                    </div>

                                    {/* Instagram */}
                                    <div className="space-y-2">
                                        <Label htmlFor="instagram" className="flex items-center gap-2">
                                            <IconBrandInstagram className="h-4 w-4 text-pink-500" />
                                            Instagram URL
                                        </Label>
                                        <Input
                                            id="instagram"
                                            type="url"
                                            placeholder="https://instagram.com/..."
                                            value={data.instagram}
                                            onChange={(e) => setData((d) => ({ ...d, instagram: e.target.value }))}
                                            disabled={isSaving}
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Saving...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <Save className="h-4 w-4" />
                                            Save for {currentLocale?.flag} {selectedLocale.toUpperCase()}
                                        </span>
                                    )}
                                </Button>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
