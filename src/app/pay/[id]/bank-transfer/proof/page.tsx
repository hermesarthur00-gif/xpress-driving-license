import { getPayLocale, getPayMessages } from "@/lib/pay-i18n";
import ProofForm from "./proof-form";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function BankTransferProofPage({ params }: Props) {
    const { id } = await params;
    const locale = await getPayLocale(id);
    const t = getPayMessages(locale);

    return <ProofForm paymentPageId={id} i18n={t} />;
}
