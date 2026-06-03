import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import ProofForm from "./proof-form";
import { getPayMessages } from "@/lib/pay-i18n";

interface Props {
    params: Promise<{ id: string; locale: string }>;
}

export default async function BankTransferProofPage({ params }: Props) {
    const { id, locale } = await params;

    const paymentPage = await prisma.paymentPage.findUnique({ where: { id } });
    if (!paymentPage) notFound();

    const t = getPayMessages(locale);

    return <ProofForm paymentPageId={id} i18n={t} />;
}
