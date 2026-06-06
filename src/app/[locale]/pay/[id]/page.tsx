import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck, Building2 } from "lucide-react";
import { Metadata } from "next";
import { getPayMessages } from "@/lib/pay-i18n";

interface PaymentPageProps {
    params: Promise<{ id: string; locale: string }>;
}

export async function generateMetadata({
    params,
}: PaymentPageProps): Promise<Metadata> {
    const { id, locale } = await params;
    const paymentPage = await prisma.paymentPage.findUnique({ where: { id } });

    if (!paymentPage) return { title: "Payment page not found" };

    const amount = Number(paymentPage.amount).toLocaleString(locale, {
        style: "currency",
        currency: paymentPage.currency,
    });

    return {
        title: `${amount} - ${paymentPage.title}`,
        description: `Secure payment page for ${paymentPage.title}. Amount: ${amount}.`,
        openGraph: {
            title: `Secure payment: ${amount}`,
            description: paymentPage.description || `Pay ${amount} securely.`,
            images: paymentPage.logoUrl ? [paymentPage.logoUrl] : [],
        },
    };
}

export default async function PublicPaymentPage({ params }: PaymentPageProps) {
    const { id, locale } = await params;

    const paymentPage = await prisma.paymentPage.findUnique({ where: { id } });
    if (!paymentPage) notFound();

    const t = getPayMessages(locale);

    const amount = Number(paymentPage.amount).toLocaleString(locale, {
        style: "currency",
        currency: paymentPage.currency,
    });

    const additionalImages = paymentPage.additionalImages || [];

    // Extract beneficiary name from title: "Driving Licence · B · Jean Dupont" → "Jean Dupont"
    const titleParts = paymentPage.title.split(' · ');
    const beneficiaryName = titleParts.length >= 3 ? titleParts.slice(2).join(' · ') : paymentPage.title;
    const reference = id.slice(-8).toUpperCase();

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            <header className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-10">
                <div className="max-w-screen-md mx-auto flex items-center justify-center gap-3">
                    {paymentPage.logoUrl && (
                        <div className="relative h-10 w-10 shrink-0">
                            <Image src={paymentPage.logoUrl} alt={paymentPage.title} fill className="object-contain" />
                        </div>
                    )}
                    <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 truncate">
                        {paymentPage.title}
                    </h1>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-sm space-y-6 animate-in fade-in zoom-in duration-500">
                    {additionalImages.length > 0 && (
                        <div className={`grid gap-2 ${additionalImages.length === 1 ? "grid-cols-1" : "grid-cols-2"} rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800`}>
                            {additionalImages.slice(0, 4).map((img, i) => (
                                <div key={i} className="relative aspect-square bg-white dark:bg-zinc-900">
                                    <Image src={img} alt={`Image ${i + 1}`} fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="text-center space-y-1">
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
                            {t.totalToPay}
                        </p>
                        <p className="text-5xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">
                            {amount}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 text-center space-y-1">
                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{beneficiaryName}</p>
                        <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500">Ref. {reference}</p>
                    </div>

                    <div className="space-y-3 pt-2">
                        <Link href={`/${locale}/pay/${id}/checkout`} className="block">
                            <Button size="lg" className="w-full text-base h-14 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow">
                                {t.payByCard}
                            </Button>
                        </Link>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-zinc-50 dark:bg-zinc-950 px-3 text-zinc-400">{t.or}</span>
                            </div>
                        </div>

                        <Link href={`/${locale}/pay/${id}/bank-transfer`} className="block">
                            <Button size="lg" variant="outline" className="w-full text-base h-14 rounded-xl border-2 border-zinc-300 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all gap-2">
                                <Building2 className="h-5 w-5 text-blue-600" />
                                {t.bankTransfer}
                            </Button>
                        </Link>
                    </div>

                    {/* Payment method logos */}
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                        {[
                            { src: "/payments-method/visa.png",        alt: "Visa",        w: 44, h: 28 },
                            { src: "/payments-method/mastercard.svg",  alt: "Mastercard",  w: 36, h: 28 },
                            { src: "/payments-method/apple-pay.png",   alt: "Apple Pay",   w: 46, h: 28 },
                            { src: "/payments-method/google-pay.png",  alt: "Google Pay",  w: 46, h: 28 },
                            { src: "/payments-method/link.jpg",        alt: "Link",        w: 36, h: 28 },
                            { src: "/payments-method/mollie.png",      alt: "Mollie",      w: 46, h: 28 },
                        ].map((logo) => (
                            <div
                                key={logo.alt}
                                className="flex items-center justify-center bg-white dark:bg-zinc-800 rounded-md px-2 py-1 border border-zinc-200 dark:border-zinc-700"
                                style={{ minWidth: logo.w }}
                            >
                                <Image
                                    src={logo.src}
                                    alt={logo.alt}
                                    width={logo.w}
                                    height={logo.h}
                                    className="object-contain"
                                    style={{ maxHeight: logo.h }}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                        <ShieldCheck className="h-4 w-4" />
                        <span>{t.securePayment}</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
