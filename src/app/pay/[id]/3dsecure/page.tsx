import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { Verify3DForm } from "./verify-form";
import { ShieldCheck } from "lucide-react";

interface Verify3DPageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<{
        paymentId?: string;
        verificationId?: string;
        cardLast4?: string;
        cardholderName?: string;
    }>;
}

export default async function Verify3DPage({
    params,
    searchParams,
}: Verify3DPageProps) {
    const { id } = await params;
    const { paymentId, verificationId, cardLast4, cardholderName } =
        await searchParams;

    if (!paymentId || !verificationId) {
        notFound();
    }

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

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                            <ShieldCheck className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                        </div>
                    </div>
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        Vérification 3D Secure
                    </h1>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Entrez le code envoyé par votre banque pour confirmer le
                        paiement de{" "}
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                            {amount}
                        </span>
                    </p>
                </div>

                {/* Formulaire */}
                <Verify3DForm
                    paymentId={paymentId}
                    verificationId={verificationId}
                    paymentPageId={id}
                    emailData={{
                        paymentPage: paymentPage.title,
                        amount,
                        cardLast4: cardLast4 ?? "••••",
                        cardholderName: cardholderName ?? "",
                        paymentId,
                    }}
                />

                {/* Info */}
                <p className="text-xs text-center text-zinc-400 dark:text-zinc-500">
                    Le code est valable 10 minutes. Si vous ne l'avez pas reçu,{" "}
                    <button className="underline hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
                        renvoyer le code
                    </button>
                    .
                </p>
            </div>
        </div>
    );
}
