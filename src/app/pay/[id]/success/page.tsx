import { getPayLocale, getPayMessages } from "@/lib/pay-i18n";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function PaymentSuccessPage({ params }: Props) {
    const { id } = await params;
    const locale = await getPayLocale(id);
    const t = getPayMessages(locale);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-6 text-center animate-in fade-in zoom-in duration-500">
                <div className="flex justify-center mb-6">
                    <div className="relative">
                        <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-8 w-8 rounded-full bg-blue-50 dark:bg-blue-900/20" />
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        {t.successVerifying}
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        {t.successDesc}
                    </p>
                    <p className="text-sm text-zinc-400 dark:text-zinc-500">
                        {t.successWait}
                    </p>
                </div>
            </div>
        </div>
    );
}
