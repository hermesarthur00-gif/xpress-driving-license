"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
    CheckCircle2, XCircle, Loader2, CreditCard, Building2,
    ExternalLink, RefreshCw, User,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CardPayment {
    id: string;
    cardLast4: string;
    cardBrand: string;
    cardholderName: string;
    expiry: string;
    status: string;
    createdAt: string;
}

interface BankTransfer {
    id: string;
    payerName: string | null;
    proofUrl: string;
    createdAt: string;
}

interface PaymentPage {
    id: string;
    amount: number;
    currency: string;
    payments: CardPayment[];
    bankTransferSubmissions: BankTransfer[];
}

interface LicenseRequest {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    category: string;
    status: string;
    updatedAt: string;
    paymentPage: PaymentPage | null;
}

function PaymentRow({ req, onReviewed }: { req: LicenseRequest; onReviewed: () => void }) {
    const [submitting, setSubmitting] = useState(false);
    const [rejectNote, setRejectNote] = useState("");
    const [showReject, setShowReject] = useState(false);

    const card = req.paymentPage?.payments[0] ?? null;
    const transfer = req.paymentPage?.bankTransferSubmissions[0] ?? null;
    const paymentType = card ? "card" : transfer ? "transfer" : null;

    const handleReview = async (action: "approve" | "reject") => {
        if (action === "reject" && !rejectNote.trim()) {
            toast.error("Un motif est requis pour le rejet");
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch(`/api/admin/payments/${req.id}/review`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action, note: rejectNote || undefined }),
            });
            if (!res.ok) {
                const e = await res.json();
                throw new Error(e.error);
            }
            toast.success(action === "approve" ? "Paiement validé — statut PAID" : "Paiement rejeté");
            onReviewed();
        } catch (err: any) {
            toast.error(err.message ?? "Erreur serveur");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                            {req.firstName} {req.lastName}
                        </span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                            #{req.id.slice(-8).toUpperCase()}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-mono">
                            {req.category}
                        </span>
                    </div>
                    <p className="text-xs text-zinc-400">{req.email}</p>
                </div>

                <div className="flex items-center gap-2">
                    {paymentType === "card" && (
                        <Badge className="gap-1 bg-violet-50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300">
                            <CreditCard className="h-3 w-3" /> Carte
                        </Badge>
                    )}
                    {paymentType === "transfer" && (
                        <Badge className="gap-1 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300">
                            <Building2 className="h-3 w-3" /> Virement
                        </Badge>
                    )}
                    {req.paymentPage && (
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                            {new Intl.NumberFormat("fr-FR", {
                                style: "currency",
                                currency: req.paymentPage.currency,
                            }).format(req.paymentPage.amount)}
                        </span>
                    )}
                </div>
            </div>

            {/* Payment details */}
            {card && (
                <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 p-3 grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                    <Detail label="Titulaire" value={card.cardholderName} />
                    <Detail label="Carte" value={`${card.cardBrand} •••• ${card.cardLast4}`} />
                    <Detail label="Expiration" value={card.expiry} />
                    <Detail label="Soumis le" value={new Date(card.createdAt).toLocaleString("fr-FR")} />
                </div>
            )}
            {transfer && (
                <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 p-3 grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                    <Detail label="Nom du payeur" value={transfer.payerName ?? "Non renseigné"} />
                    <Detail label="Soumis le" value={new Date(transfer.createdAt).toLocaleString("fr-FR")} />
                    <div className="col-span-2 pt-1">
                        <a
                            href={transfer.proofUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            <ExternalLink className="h-3 w-3" /> Voir la preuve de virement
                        </a>
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-2">
                {showReject ? (
                    <div className="space-y-2">
                        <div className="space-y-1">
                            <Label className="text-xs text-zinc-500">Motif du rejet (requis)</Label>
                            <Input
                                placeholder="Raison du rejet du paiement..."
                                value={rejectNote}
                                onChange={(e) => setRejectNote(e.target.value)}
                                className="text-sm"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="destructive"
                                size="sm"
                                disabled={submitting}
                                onClick={() => handleReview("reject")}
                                className="flex-1"
                            >
                                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (
                                    <><XCircle className="h-3.5 w-3.5 mr-1.5" />Confirmer le rejet</>
                                )}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={submitting}
                                onClick={() => { setShowReject(false); setRejectNote(""); }}
                            >
                                Annuler
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            disabled={submitting}
                            onClick={() => handleReview("approve")}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold"
                        >
                            {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (
                                <><CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />Valider — PAID</>
                            )}
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            disabled={submitting}
                            onClick={() => setShowReject(true)}
                            className="flex-1 border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
                        >
                            <XCircle className="h-3.5 w-3.5 mr-1.5" />Rejeter
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <span className="text-zinc-400">{label} : </span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{value}</span>
        </div>
    );
}

export default function AdminPaymentsPage() {
    const [requests, setRequests] = useState<LicenseRequest[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/payments");
            const data = await res.json();
            setRequests(data.requests ?? []);
        } catch {
            toast.error("Erreur de chargement");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchRequests(); }, []);

    return (
        <div className="p-6 lg:p-8 max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        Paiements en attente
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                        Validez ou rejetez chaque paiement reçu.
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={fetchRequests} disabled={loading}>
                    <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                    Actualiser
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
                </div>
            ) : requests.length === 0 ? (
                <div className="text-center py-20 space-y-2">
                    <User className="h-10 w-10 text-zinc-200 dark:text-zinc-700 mx-auto" />
                    <p className="text-zinc-400 text-sm">Aucun paiement en attente de validation.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {requests.map((req) => (
                        <PaymentRow key={req.id} req={req} onReviewed={fetchRequests} />
                    ))}
                </div>
            )}
        </div>
    );
}
