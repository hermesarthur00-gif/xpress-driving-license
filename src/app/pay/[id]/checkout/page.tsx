import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { CheckoutForm } from "./checkout-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getPayLocale, getPayMessages } from "@/lib/pay-i18n";

interface CheckoutPageProps {
    params: Promise<{ id: string }>;
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
    const { id } = await params;

    const paymentPage = await prisma.paymentPage.findUnique({ where: { id } });
    if (!paymentPage) notFound();

    const locale = await getPayLocale(id);
    const t = getPayMessages(locale);

    const amount = Number(paymentPage.amount).toLocaleString(locale, {
        style: "currency",
        currency: paymentPage.currency,
    });

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-6">
                <Link
                    href={`/pay/${id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    {t.back}
                </Link>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {paymentPage.title}
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                        {amount}
                    </span>
                </div>

                <CheckoutForm paymentPageId={id} amount={amount} i18n={t} />
            </div>
        </div>
    );
}
