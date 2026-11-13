"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Copy, Check, ArrowRight, ShieldCheck, Clock, Building2 } from "lucide-react";
import { toast } from "@/lib/safe-toast";
import type { PayMessages } from "@/lib/pay-i18n";

interface Props {
    paymentPageId: string;
    amount: string;
    locale: string;
    titulaire: string;
    iban: string;
    bic: string;
    i18n: PayMessages;
}

function CopyRow({ label, value, copiedLabel }: { label: string; value: string; copiedLabel: string }) {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success(`${label} — ${copiedLabel}`);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex items-center justify-between py-3.5 px-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800 gap-4">
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-0.5">
                    {label}
                </p>
                <p className="text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {value}
                </p>
            </div>
            <button
                onClick={copy}
                className="shrink-0 h-8 w-8 flex items-center justify-center rounded-lg bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-600 transition-colors"
            >
                {copied ? (
                    <Check className="h-3.5 w-3.5 text-green-500" />
                ) : (
                    <Copy className="h-3.5 w-3.5 text-zinc-500" />
                )}
            </button>
        </div>
    );
}

export default function BankTransferDetails({ paymentPageId, amount, locale, titulaire, iban, bic, i18n: t }: Props) {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            <header className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-10">
                <div className="max-w-screen-md mx-auto flex items-center justify-center gap-3">
                    <Building2 className="h-5 w-5 text-blue-600" />
                    <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                        {t.bankTransfer}
                    </h1>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4 py-8">
                <div className="w-full max-w-sm space-y-5 animate-in fade-in zoom-in duration-500">
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 justify-center">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <span>{t.delay}</span>
                    </div>

                    <div className="space-y-2.5">
                        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest text-center">
                            {t.bankDetails}
                        </p>
                        <CopyRow label={t.accountHolder} value={titulaire} copiedLabel="OK" />
                        <CopyRow label="IBAN" value={iban} copiedLabel="OK" />
                        <CopyRow label="BIC / SWIFT" value={bic} copiedLabel="OK" />
                        <CopyRow label={t.amount} value={amount} copiedLabel="OK" />
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-2xl p-4 text-sm text-zinc-700 dark:text-zinc-300 space-y-2 leading-relaxed">
                        <p>{t.transferInfo1}</p>
                        <p>{t.transferInfo2}</p>
                        <p>{t.transferInfo3}</p>
                    </div>

                    <Button
                        size="lg"
                        className="w-full h-14 rounded-xl text-base font-semibold shadow-lg shadow-blue-500/20"
                        onClick={() => router.push(`/${locale}/pay/${paymentPageId}/bank-transfer/proof`)}
                    >
                        <ArrowRight className="h-5 w-5 mr-2" />
                        {t.iHavePaid}
                    </Button>

                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                        <ShieldCheck className="h-4 w-4" />
                        <span>{t.securePayment}</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
