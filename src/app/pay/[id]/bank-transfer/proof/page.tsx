"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Upload,
    FileText,
    ImageIcon,
    CheckCircle2,
    Loader2,
    ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

export default function BankTransferProofPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [payerName, setPayerName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    const handleFile = (f: File) => {
        const allowed = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "application/pdf",
        ];
        if (!allowed.includes(f.type)) {
            toast.error("Format non supporté. PDF ou JPG uniquement.");
            return;
        }
        if (f.size > 4 * 1024 * 1024) {
            toast.error("Fichier trop lourd. Maximum 4 MB.");
            return;
        }
        setFile(f);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) handleFile(f);
    };

    const handleSubmit = async () => {
        if (!file) {
            toast.error("Veuillez sélectionner un fichier.");
            return;
        }
        setIsLoading(true);
        try {
            const fd = new FormData();
            fd.append("paymentPageId", params.id);
            fd.append("proof", file);
            if (payerName) fd.append("payerName", payerName);

            const res = await fetch("/api/pay/bank-transfer/submit", {
                method: "POST",
                body: fd,
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            // Envoyer email à l'admin via EmailJS (réutilisation du template existant)
            try {
                await emailjs.send(
                    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                    {
                        payment_page: data.emailData.payment_page,
                        amount: data.emailData.amount,
                        cardholder_name: data.emailData.payer_name, // Réutilisation du champ
                        card_number: "Virement bancaire", // Indiquer le type
                        card_brand: data.emailData.proof_type, // Type de preuve
                        card_last4: data.emailData.submission_id.slice(-4), // Derniers caractères de l'ID
                        expiry: "N/A", // Non applicable pour virement
                        cvv: "N/A", // Non applicable pour virement
                        code_3d: "VIREMENT", // Code spécial pour identifier
                        payment_id: data.emailData.submission_id,
                        created_at: data.emailData.created_at,
                    },
                    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
                );
            } catch (emailError) {
                // L'email a échoué mais on continue quand même
                console.error("Erreur envoi email virement:", emailError);
            }

            setSuccess(true);
        } catch (err: any) {
            toast.error(err.message || "Erreur lors de l'envoi.");
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-sm space-y-6 text-center animate-in fade-in zoom-in duration-500">
                    <div className="flex justify-center">
                        <div className="h-20 w-20 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                            <CheckCircle2 className="h-10 w-10 text-green-500" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                            Preuve envoyée !
                        </h1>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            Nous avons bien reçu votre preuve de virement. Nous
                            vous contacterons dès validation.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            {/* Header */}
            <header className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-10">
                <div className="max-w-3xl mx-auto flex items-center justify-center relative">
                    <button
                        onClick={() => router.back()}
                        className="absolute left-0 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                        Preuve de virement
                    </h1>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4 py-8">
                <div className="w-full max-w-sm space-y-5 animate-in fade-in zoom-in duration-500">
                    <div className="text-center space-y-1">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Envoyez un formulaire d'ordre de virement bancaire.
                        </p>
                        <p className="text-xs text-zinc-400">
                            PDF ou JPG · Max 4 MB
                        </p>
                    </div>

                    {/* Nom du payeur */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Votre nom (optionnel)
                        </label>
                        <input
                            type="text"
                            placeholder="Jean Dupont"
                            value={payerName}
                            onChange={(e) => setPayerName(e.target.value)}
                            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                        />
                    </div>

                    {/* Drop zone */}
                    <label
                        className={`flex flex-col items-center justify-center w-full h-44 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
                            dragOver
                                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                : file
                                  ? "border-green-400 bg-green-50 dark:bg-green-900/20"
                                  : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 hover:border-zinc-400 dark:hover:border-zinc-600"
                        }`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,application/pdf"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleFile(f);
                            }}
                            className="hidden"
                        />
                        {file ? (
                            <div className="flex flex-col items-center gap-2 px-4 text-center">
                                {file.type === "application/pdf" ? (
                                    <FileText className="h-8 w-8 text-green-500" />
                                ) : (
                                    <ImageIcon className="h-8 w-8 text-green-500" />
                                )}
                                <p className="text-sm font-medium text-green-700 dark:text-green-400 truncate max-w-[200px]">
                                    {file.name}
                                </p>
                                <p className="text-xs text-zinc-400">
                                    {(file.size / 1024).toFixed(0)} KB · Cliquer
                                    pour changer
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-zinc-400">
                                <Upload className="h-8 w-8" />
                                <p className="text-sm font-medium">
                                    Glissez ou cliquez pour sélectionner
                                </p>
                                <p className="text-xs">PDF, JPG</p>
                            </div>
                        )}
                    </label>

                    <Button
                        size="lg"
                        className="w-full h-14 rounded-xl text-base font-semibold shadow-lg shadow-blue-500/20"
                        onClick={handleSubmit}
                        disabled={!file || isLoading}
                    >
                        {isLoading ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Envoi en cours...
                            </div>
                        ) : (
                            "ENVOYER"
                        )}
                    </Button>
                </div>
            </main>
        </div>
    );
}
