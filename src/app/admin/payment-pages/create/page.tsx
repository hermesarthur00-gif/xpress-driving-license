"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Upload, Copy, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CreatePaymentPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [createdUrl, setCreatedUrl] = useState<string | null>(null);

    // Form state
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [currency, setCurrency] = useState("EUR");
    const [description, setDescription] = useState("");
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [additionalImages, setAdditionalImages] = useState<File[]>([]);
    const [additionalPreviews, setAdditionalPreviews] = useState<string[]>([]);

    // Gérer la sélection du logo
    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Gérer la sélection des images additionnelles
    const handleAdditionalImagesChange = (
        e: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            // Limiter à 4 images au total
            const totalImages = [...additionalImages, ...files].slice(0, 4);
            setAdditionalImages(totalImages);

            // Générer les prévisualisations
            const newPreviews: string[] = [];
            let processed = 0;

            totalImages.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    newPreviews.push(reader.result as string);
                    processed++;
                    if (processed === totalImages.length) {
                        setAdditionalPreviews(newPreviews);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeAdditionalImage = (index: number) => {
        const newImages = [...additionalImages];
        newImages.splice(index, 1);
        setAdditionalImages(newImages);

        const newPreviews = [...additionalPreviews];
        newPreviews.splice(index, 1);
        setAdditionalPreviews(newPreviews);
    };

    // Créer la page de paiement
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("amount", amount);
            formData.append("currency", currency);
            formData.append("description", description);
            if (logoFile) {
                formData.append("logo", logoFile);
            }
            additionalImages.forEach((file) => {
                formData.append("additionalImages", file);
            });

            const response = await fetch("/api/admin/payment-pages", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Erreur lors de la création");
            }

            toast.success("Page de paiement créée avec succès !");
            setCreatedUrl(data.paymentUrl);
        } catch (error: any) {
            console.error("Erreur:", error);
            toast.error(error.message || "Erreur lors de la création");
        } finally {
            setIsLoading(false);
        }
    };

    // Copier le lien
    const copyToClipboard = () => {
        if (createdUrl) {
            navigator.clipboard.writeText(createdUrl);
            toast.success("Lien copié !");
        }
    };

    // Si la page est créée, afficher le résultat
    if (createdUrl) {
        return (
            <div className="p-8">
                <div className="max-w-2xl mx-auto">
                    <Card className="shadow-2xl border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle className="text-2xl">
                                ✅ Page de paiement créée !
                            </CardTitle>
                            <CardDescription>
                                Votre page de paiement est prête à être partagée
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Lien de paiement</Label>
                                <div className="flex gap-2">
                                    <Input
                                        value={createdUrl}
                                        readOnly
                                        className="font-mono text-sm"
                                    />
                                    <Button
                                        onClick={copyToClipboard}
                                        variant="outline"
                                        size="icon"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        onClick={() =>
                                            window.open(createdUrl, "_blank")
                                        }
                                        variant="outline"
                                        size="icon"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    onClick={() => {
                                        setCreatedUrl(null);
                                        setTitle("");
                                        setAmount("");
                                        setDescription("");
                                        setLogoFile(null);
                                        setLogoPreview(null);
                                        setAdditionalImages([]);
                                        setAdditionalPreviews([]);
                                    }}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Créer une autre page
                                </Button>
                                <Link
                                    href="/admin/payment-pages"
                                    className="flex-1"
                                >
                                    <Button className="w-full">
                                        Voir toutes les pages
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="max-w-2xl mx-auto">
                <Card className="shadow-2xl border-zinc-200 dark:border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-2xl">
                            Créer une page de paiement
                        </CardTitle>
                        <CardDescription>
                            Générez un lien de paiement personnalisé à partager
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Titre */}
                            <div className="space-y-2">
                                <Label htmlFor="title">
                                    Titre{" "}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    placeholder="Ex: Abonnement Premium"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            {/* Logo */}
                            <div className="space-y-2">
                                <Label htmlFor="logo">Logo (optionnel)</Label>
                                <div className="flex items-center gap-4">
                                    {logoPreview && (
                                        <div className="relative h-20 w-20 rounded-lg border-2 border-zinc-200 dark:border-zinc-800 overflow-hidden">
                                            <Image
                                                src={logoPreview}
                                                alt="Logo preview"
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <Input
                                            id="logo"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleLogoChange}
                                            disabled={isLoading}
                                            className="cursor-pointer"
                                        />
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                            PNG, JPG ou SVG (max 2MB)
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Images additionnelles (Grille) */}
                            <div className="space-y-2">
                                <Label htmlFor="additionalImages">
                                    Images additionnelles (Max 4)
                                </Label>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-4 gap-4">
                                        {additionalPreviews.map(
                                            (preview, index) => (
                                                <div
                                                    key={index}
                                                    className="relative aspect-square rounded-lg border-2 border-zinc-200 dark:border-zinc-800 overflow-hidden group"
                                                >
                                                    <Image
                                                        src={preview}
                                                        alt={`Preview ${index + 1}`}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeAdditionalImage(
                                                                index,
                                                            )
                                                        }
                                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <Upload className="h-3 w-3 rotate-45" />{" "}
                                                        {/* Using Upload icon rotated as a cross roughly, or could import X */}
                                                    </button>
                                                </div>
                                            ),
                                        )}
                                        {additionalImages.length < 4 && (
                                            <label className="flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700 cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
                                                <Upload className="h-6 w-6 text-zinc-400 mb-2" />
                                                <span className="text-xs text-zinc-500">
                                                    Ajouter
                                                </span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    multiple
                                                    onChange={
                                                        handleAdditionalImagesChange
                                                    }
                                                    className="hidden"
                                                    disabled={isLoading}
                                                />
                                            </label>
                                        )}
                                    </div>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Ces images s'afficheront en grille 2x2
                                        avant le montant.
                                    </p>
                                </div>
                            </div>

                            {/* Montant et Devise */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="amount">
                                        Montant{" "}
                                        <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="amount"
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        max="999999.99"
                                        placeholder="29.99"
                                        value={amount}
                                        onChange={(e) =>
                                            setAmount(e.target.value)
                                        }
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="currency">
                                        Devise{" "}
                                        <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={currency}
                                        onValueChange={setCurrency}
                                        disabled={isLoading}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="EUR">
                                                EUR (€)
                                            </SelectItem>
                                            <SelectItem value="USD">
                                                USD ($)
                                            </SelectItem>
                                            <SelectItem value="GBP">
                                                GBP (£)
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description">
                                    Description{" "}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Textarea
                                    id="description"
                                    placeholder="Décrivez le produit ou service..."
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    required
                                    disabled={isLoading}
                                    rows={4}
                                />
                            </div>

                            {/* Bouton Submit */}
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                        Création...
                                    </div>
                                ) : (
                                    <>
                                        <Upload className="h-4 w-4 mr-2" />
                                        Créer la page de paiement
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
