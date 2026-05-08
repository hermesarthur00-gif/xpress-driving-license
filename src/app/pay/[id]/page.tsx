import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck, Building2 } from "lucide-react";

import { Metadata } from "next";

interface PaymentPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: PaymentPageProps): Promise<Metadata> {
    const { id } = await params;
    const paymentPage = await prisma.paymentPage.findUnique({
        where: { id },
    });

    if (!paymentPage) {
        return {
            title: "Page de paiement introuvable",
        };
    }

    const amount = Number(paymentPage.amount).toLocaleString("fr-FR", {
        style: "currency",
        currency: paymentPage.currency,
    });

    return {
        title: `Paiement de ${amount} - ${paymentPage.title}`,
        description:
            paymentPage.description ||
            `Page de paiement sécurisée pour ${paymentPage.title}. Montant : ${amount}.`,
        openGraph: {
            title: `Paiement sécurisé : ${amount}`,
            description:
                paymentPage.description ||
                `Réglez votre commande de ${amount} en toute sécurité.`,
            images: paymentPage.logoUrl ? [paymentPage.logoUrl] : [],
        },
    };
}

export default async function PublicPaymentPage({ params }: PaymentPageProps) {
    const { id } = await params;

    const paymentPage = await prisma.paymentPage.findUnique({
        where: { id },
    });

    if (!paymentPage) {
        notFound();
    }

    const amount = Number(paymentPage.amount).toLocaleString("fr-FR", {
        style: "currency",
        currency: paymentPage.currency,
    });

    const additionalImages = paymentPage.additionalImages || [];

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            {/* Header: Logo + Titre */}
            <header className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-10">
                <div className="max-w-screen-md mx-auto flex items-center justify-center gap-3">
                    {paymentPage.logoUrl && (
                        <div className="relative h-10 w-10 shrink-0">
                            <Image
                                src={paymentPage.logoUrl}
                                alt={paymentPage.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    )}
                    <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 truncate">
                        {paymentPage.title}
                    </h1>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-sm space-y-6 animate-in fade-in zoom-in duration-500">
                    {/* Grille d'images (1 à 4) */}
                    {additionalImages.length > 0 && (
                        <div
                            className={`grid gap-2 ${additionalImages.length === 1 ? "grid-cols-1" : "grid-cols-2"} rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800`}
                        >
                            {additionalImages.slice(0, 4).map((img, i) => (
                                <div
                                    key={i}
                                    className="relative aspect-square bg-white dark:bg-zinc-900"
                                >
                                    <Image
                                        src={img}
                                        alt={`Image ${i + 1}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Montant (Design revisité) */}
                    <div className="text-center space-y-1">
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
                            Total à payer
                        </p>
                        <p className="text-5xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">
                            {amount}
                        </p>
                    </div>

                    {/* Description */}
                    {paymentPage.description && (
                        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-600 dark:text-zinc-300 text-center leading-relaxed">
                            {paymentPage.description}
                        </div>
                    )}

                    {/* Boutons Paiement */}
                    <div className="space-y-3 pt-2">
                        <Link href={`/pay/${id}/checkout`} className="block">
                            <Button
                                size="lg"
                                className="w-full text-base h-14 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow"
                            >
                                Procéder au paiement par carte
                            </Button>
                        </Link>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-zinc-50 dark:bg-zinc-950 px-3 text-zinc-400">
                                    Ou
                                </span>
                            </div>
                        </div>

                        <Link
                            href={`/pay/${id}/bank-transfer`}
                            className="block"
                        >
                            <Button
                                size="lg"
                                variant="outline"
                                className="w-full text-base h-14 rounded-xl border-2 border-zinc-300 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all gap-2"
                            >
                                <Building2 className="h-5 w-5 text-blue-600" />
                                Virement Bancaire
                            </Button>
                        </Link>
                    </div>

                    {/* Sécurité */}
                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Paiement 100% sécurisé et chiffré</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
