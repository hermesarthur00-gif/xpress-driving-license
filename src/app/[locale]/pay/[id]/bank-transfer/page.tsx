import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import BankTransferDetails from "./bank-transfer-details";
import { getPayMessages, getBankSettings } from "@/lib/pay-i18n";

interface Props {
    params: Promise<{ id: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id, locale } = await params;
    const t = getPayMessages(locale);
    const page = await prisma.paymentPage.findUnique({ where: { id } });
    return {
        title: page ? `${t.bankTransfer} - ${page.title}` : t.bankTransfer,
    };
}

export default async function BankTransferPage({ params }: Props) {
    const { id, locale } = await params;

    const t = getPayMessages(locale);

    const [paymentPage, settings] = await Promise.all([
        prisma.paymentPage.findUnique({ where: { id } }),
        getBankSettings(locale),
    ]);

    if (!paymentPage) notFound();

    const amount = Number(paymentPage.amount).toLocaleString(locale, {
        style: "currency",
        currency: paymentPage.currency,
    });

    return (
        <BankTransferDetails
            paymentPageId={id}
            amount={amount}
            locale={locale}
            titulaire={settings?.titulaire ?? t.notConfigured}
            iban={settings?.iban ?? t.notConfigured}
            bic={settings?.bic ?? t.notConfigured}
            i18n={t}
        />
    );
}
