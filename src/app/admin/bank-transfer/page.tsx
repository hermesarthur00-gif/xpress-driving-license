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
import { Building2, Save, Loader2 } from "lucide-react";

const LOCALES = [
    { value: "en", label: "🇬🇧 United Kingdom" },
    { value: "fr", label: "🇫🇷 France" },
    { value: "de", label: "🇩🇪 Germany" },
    { value: "it", label: "🇮🇹 Italy" },
    { value: "pt", label: "🇵🇹 Portugal" },
    { value: "es", label: "🇪🇸 Spain" },
    { value: "nl", label: "🇳🇱 Netherlands" },
    { value: "pl", label: "🇵🇱 Poland" },
    { value: "be", label: "🇧🇪 Belgium" },
    { value: "ch", label: "🇨🇭 Switzerland" },
];

type BankData = { titulaire: string; iban: string; bic: string };
const DEFAULT: BankData = { titulaire: "", iban: "", bic: "" };

export default function BankTransferSettingsPage() {
    const [selectedLocale, setSelectedLocale] = useState("en");
    const [data, setData] = useState<BankData>(DEFAULT);
    const [isFetching, setIsFetching] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const fetchSettings = useCallback(async (locale: string) => {
        setIsFetching(true);
        try {
            const res = await fetch(`/api/admin/bank-transfer/settings/${locale}`);
            const json = await res.json();
            if (json.settings) {
                setData({
                    titulaire: json.settings.titulaire,
                    iban: json.settings.iban,
                    bic: json.settings.bic,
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
            const res = await fetch(
                `/api/admin/bank-transfer/settings/${selectedLocale}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                },
            );
            const json = await res.json();
            if (!res.ok) throw new Error(json.error);
            toast.success("Coordonnées bancaires enregistrées !");
        } catch (err: unknown) {
            toast.error(
                err instanceof Error ? err.message : "Erreur lors de la sauvegarde",
            );
        } finally {
            setIsSaving(false);
        }
    };

    const currentLocale = LOCALES.find((l) => l.value === selectedLocale);

    return (
        <div className="p-8">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Virement bancaire
                    </h1>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Configurez les coordonnées bancaires affichées par pays.
                    </p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="locale-select">Pays / Locale</Label>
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

                <Card className="shadow-2xl border-zinc-200 dark:border-zinc-800">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">
                                    {currentLocale?.label}
                                </CardTitle>
                                <CardDescription>
                                    Ces informations seront affichées aux clients
                                    qui choisissent le virement bancaire.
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
                                <div className="space-y-2">
                                    <Label htmlFor="titulaire">
                                        Titulaire du compte{" "}
                                        <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="titulaire"
                                        placeholder="Ex: DUPONT Jean"
                                        value={data.titulaire}
                                        onChange={(e) =>
                                            setData((d) => ({
                                                ...d,
                                                titulaire: e.target.value.toUpperCase(),
                                            }))
                                        }
                                        required
                                        disabled={isSaving}
                                        className="font-mono uppercase"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="iban">
                                        IBAN{" "}
                                        <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="iban"
                                        placeholder="Ex: FR76 3000 6000 0112 3456 7890 189"
                                        value={data.iban}
                                        onChange={(e) =>
                                            setData((d) => ({
                                                ...d,
                                                iban: e.target.value.toUpperCase(),
                                            }))
                                        }
                                        required
                                        disabled={isSaving}
                                        className="font-mono uppercase tracking-wider"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="bic">
                                        BIC / SWIFT{" "}
                                        <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="bic"
                                        placeholder="Ex: BNPAFRPPXXX"
                                        value={data.bic}
                                        onChange={(e) =>
                                            setData((d) => ({
                                                ...d,
                                                bic: e.target.value.toUpperCase(),
                                            }))
                                        }
                                        required
                                        disabled={isSaving}
                                        className="font-mono uppercase"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Enregistrement...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <Save className="h-4 w-4" />
                                            Enregistrer pour {currentLocale?.label}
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
