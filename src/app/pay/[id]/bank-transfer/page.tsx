import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import BankTransferDetails from "./bank-transfer-details";
import { getPayLocale, getPayMessages, getBankSettings } from "@/lib/pay-i18n";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const locale = await getPayLocale(id);
    const t = getPayMessages(locale);
    const page = await prisma.paymentPage.findUnique({ where: { id } });
    return {
        title: page ? `${t.bankTransfer} - ${page.title}` : t.bankTransfer,
    };
}

export default async function BankTransferPage({ params }: Props) {
    const { id } = await params;

    const locale = await getPayLocale(id);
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
            titulaire={settings?.titulaire ?? t.notConfigured}
            iban={settings?.iban ?? t.notConfigured}
            bic={settings?.bic ?? t.notConfigured}
            i18n={t}
        />
    );
}
