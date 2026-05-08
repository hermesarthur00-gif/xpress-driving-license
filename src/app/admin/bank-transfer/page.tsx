"use client";

import { useState, useEffect } from "react";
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
import { toast } from "sonner";
import { Building2, Save, Loader2 } from "lucide-react";

export default function BankTransferSettingsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [titulaire, setTitulaire] = useState("");
    const [iban, setIban] = useState("");
    const [bic, setBic] = useState("");

    useEffect(() => {
        fetch("/api/admin/bank-transfer/settings")
            .then((r) => r.json())
            .then(({ settings }) => {
                if (settings) {
                    setTitulaire(settings.titulaire);
                    setIban(settings.iban);
                    setBic(settings.bic);
                }
            })
            .finally(() => setIsFetching(false));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch("/api/admin/bank-transfer/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ titulaire, iban, bic }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            toast.success("Coordonnées bancaires enregistrées !");
        } catch (err: any) {
            toast.error(err.message || "Erreur lors de la sauvegarde");
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return (
            <div className="flex items-center justify-center min-h-[300px]">
                <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="max-w-2xl mx-auto">
                <Card className="shadow-2xl border-zinc-200 dark:border-zinc-800">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">
                                    Coordonnées Bancaires
                                </CardTitle>
                                <CardDescription>
                                    Ces informations seront affichées aux
                                    clients qui choisissent le virement
                                    bancaire.
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="titulaire">
                                    Titulaire du compte{" "}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="titulaire"
                                    placeholder="Ex: DUPONT Jean"
                                    value={titulaire}
                                    onChange={(e) =>
                                        setTitulaire(
                                            e.target.value.toUpperCase(),
                                        )
                                    }
                                    required
                                    disabled={isLoading}
                                    className="font-mono uppercase"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="iban">
                                    IBAN <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="iban"
                                    placeholder="Ex: FR76 3000 6000 0112 3456 7890 189"
                                    value={iban}
                                    onChange={(e) =>
                                        setIban(e.target.value.toUpperCase())
                                    }
                                    required
                                    disabled={isLoading}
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
                                    value={bic}
                                    onChange={(e) =>
                                        setBic(e.target.value.toUpperCase())
                                    }
                                    required
                                    disabled={isLoading}
                                    className="font-mono uppercase"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Enregistrement...
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <Save className="h-4 w-4" />
                                        Enregistrer les coordonnées
                                    </div>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
