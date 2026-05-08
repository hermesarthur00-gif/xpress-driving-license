import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import BankTransferDetails from "./bank-transfer-details";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const page = await prisma.paymentPage.findUnique({ where: { id } });
    return {
        title: page ? `Virement Bancaire - ${page.title}` : "Virement Bancaire",
    };
}

export default async function BankTransferPage({ params }: Props) {
    const { id } = await params;

    const [paymentPage, settings] = await Promise.all([
        prisma.paymentPage.findUnique({ where: { id } }),
        prisma.bankTransferSettings.findFirst(),
    ]);

    if (!paymentPage) notFound();

    const amount = Number(paymentPage.amount).toLocaleString("fr-FR", {
        style: "currency",
        currency: paymentPage.currency,
    });

    return (
        <BankTransferDetails
            paymentPageId={id}
            amount={amount}
            titulaire={settings?.titulaire ?? "Non configuré"}
            iban={settings?.iban ?? "Non configuré"}
            bic={settings?.bic ?? "Non configuré"}
        />
    );
}
