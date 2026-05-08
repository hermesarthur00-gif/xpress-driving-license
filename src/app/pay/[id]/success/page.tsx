import { Button } from "@/components/ui/button";

export default function PaymentSuccessPage() {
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
                        Vérification en cours...
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Nous finalisons la validation de votre paiement auprès
                        de votre banque.
                    </p>
                    <p className="text-sm text-zinc-400 dark:text-zinc-500">
                        Cette opération peut prendre quelques secondes.
                        <br />
                        Veuillez ne pas fermer cette page.
                    </p>
                </div>

                <div className="pt-8">
                    {/* Bouton dissimulé ou désactivé pour empêcher la sortie prématurée, 
                         ou un bouton 'Retour' qui n'apparait qu'après un long délai si on voulait faire du JS.
                         Pour l'instant, on laisse juste le loader comme demandé. */}
                </div>
            </div>
        </div>
    );
}
