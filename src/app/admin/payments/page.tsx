"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
    CheckCircle2, XCircle, Loader2, CreditCard, Building2,
    ExternalLink, RefreshCw, User, Plus, ChevronDown, ChevronUp,
    FileText,
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const CURRENCIES = ["EUR", "GBP", "USD", "CHF", "PLN"] as const;

interface CardPayment {
    id: string; cardLast4: string; cardBrand: string;
    cardholderName: string; expiry: string; status: string; createdAt: string;
}
interface BankTransfer {
    id: string; payerName: string | null; proofUrl: string; createdAt: string;
}
interface PaymentPageData {
    id: string; amount: number; currency: string;
    payments: CardPayment[];
    bankTransferSubmissions: BankTransfer[];
}
interface PaymentItem {
    type: "license" | "standalone";
    id: string;
    name: string;
    email: string;
    label: string;
    updatedAt: string;
    paymentPage: PaymentPageData | null;
}
interface UserOption {
    userId: string; firstName: string; lastName: string; email: string;
}

// ─── Create Payment Form ───────────────────────────────────────────────────────

function CreatePaymentForm({ onCreated }: { onCreated: () => void }) {
    const [users, setUsers] = useState<UserOption[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [selectedUserId, setSelectedUserId] = useState("");
    const [userSearch, setUserSearch] = useState("");
    const [amount, setAmount] = useState("");
    const [currency, setCurrency] = useState("EUR");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [note, setNote] = useState("");

    useEffect(() => {
        fetch("/api/admin/users")
            .then((r) => r.json())
            .then((d) => setUsers(d.users ?? []))
            .catch(() => toast.error("Erreur chargement utilisateurs"))
            .finally(() => setLoadingUsers(false));
    }, []);

    const filteredUsers = userSearch.trim()
        ? users.filter((u) =>
            `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(userSearch.toLowerCase())
        )
        : users;

    const selectedUser = users.find((u) => u.userId === selectedUserId);

    const handleSubmit = async () => {
        if (!selectedUserId) { toast.error("Sélectionnez un utilisateur"); return; }
        if (!title.trim()) { toast.error("Titre requis"); return; }
        if (!description.trim()) { toast.error("Description requise"); return; }
        if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
            toast.error("Montant invalide"); return;
        }

        setSubmitting(true);
        try {
            const res = await fetch("/api/admin/payments/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: selectedUserId,
                    firstName: selectedUser!.firstName,
                    lastName: selectedUser!.lastName,
                    email: selectedUser!.email,
                    title,
                    description,
                    amount: parseFloat(amount),
                    currency,
                    note: note || undefined,
                }),
            });
            if (!res.ok) { const e = await res.json(); throw new Error(e.error); }
            toast.success("Page de paiement créée — email envoyé à l'utilisateur");
            setSelectedUserId(""); setTitle(""); setDescription("");
            setAmount(""); setNote(""); setUserSearch("");
            onCreated();
        } catch (err: any) {
            toast.error(err.message ?? "Erreur serveur");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                <Plus className="h-4 w-4 text-zinc-400" /> Créer un paiement supplémentaire
            </h2>

            <div className="grid lg:grid-cols-2 gap-4">
                {/* User selection */}
                <div className="space-y-2 lg:col-span-2">
                    <Label className="text-xs text-zinc-500">Utilisateur</Label>
                    {loadingUsers ? (
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Chargement...
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <Input
                                placeholder="Rechercher par nom ou email..."
                                value={userSearch}
                                onChange={(e) => { setUserSearch(e.target.value); setSelectedUserId(""); }}
                            />
                            {(userSearch.trim() || !selectedUserId) && filteredUsers.length > 0 && !selectedUserId && (
                                <div className="max-h-40 overflow-y-auto rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 divide-y divide-zinc-100 dark:divide-zinc-800">
                                    {filteredUsers.slice(0, 10).map((u) => (
                                        <button
                                            key={u.userId}
                                            type="button"
                                            onClick={() => { setSelectedUserId(u.userId); setUserSearch(`${u.firstName} ${u.lastName}`); }}
                                            className="w-full text-left px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                                        >
                                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                                                {u.firstName} {u.lastName}
                                            </p>
                                            <p className="text-xs text-zinc-400">{u.email}</p>
                                        </button>
                                    ))}
                                </div>
                            )}
                            {selectedUser && (
                                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 text-sm">
                                    <User className="h-3.5 w-3.5 text-blue-500" />
                                    <span className="font-medium text-blue-700 dark:text-blue-300">
                                        {selectedUser.firstName} {selectedUser.lastName}
                                    </span>
                                    <span className="text-blue-500 text-xs">— {selectedUser.email}</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Title */}
                <div className="space-y-1.5 lg:col-span-2">
                    <Label className="text-xs text-zinc-500">Titre du paiement</Label>
                    <Input
                        placeholder="ex: Frais de traitement supplémentaires"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                {/* Description */}
                <div className="space-y-1.5 lg:col-span-2">
                    <Label className="text-xs text-zinc-500">Description</Label>
                    <Textarea
                        placeholder="Détails du paiement demandé..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={2}
                        className="resize-none"
                    />
                </div>

                {/* Amount + Currency */}
                <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-500">Montant</Label>
                    <Input
                        type="number" min="1" step="0.01" placeholder="250.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <div className="space-y-1.5">
                    <Label className="text-xs text-zinc-500">Devise</Label>
                    <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {CURRENCIES.map((c) => (
                                <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Note */}
                <div className="space-y-1.5 lg:col-span-2">
                    <Label className="text-xs text-zinc-500">Note pour l'utilisateur (optionnel)</Label>
                    <Input
                        placeholder="Message inclus dans l'email..."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>
            </div>

            <Button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
                {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <><Plus className="h-4 w-4 mr-2" />Créer et envoyer par email</>
                )}
            </Button>
        </div>
    );
}

// ─── Payment Item Row ──────────────────────────────────────────────────────────

function PaymentRow({ item, onReviewed }: { item: PaymentItem; onReviewed: () => void }) {
    const [submitting, setSubmitting] = useState(false);
    const [rejectNote, setRejectNote] = useState("");
    const [showReject, setShowReject] = useState(false);

    const card = item.paymentPage?.payments[0] ?? null;
    const transfer = item.paymentPage?.bankTransferSubmissions[0] ?? null;
    const paymentMethod = card ? "card" : transfer ? "transfer" : null;

    const handleReview = async (action: "approve" | "reject") => {
        if (action === "reject" && !rejectNote.trim()) {
            toast.error("Un motif est requis pour le rejet");
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch(`/api/admin/payments/${item.id}/review`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action, type: item.type, note: rejectNote || undefined }),
            });
            if (!res.ok) { const e = await res.json(); throw new Error(e.error); }
            toast.success(action === "approve" ? "Paiement validé ✓" : "Paiement rejeté");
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
                        <span className="font-semibold text-zinc-900 dark:text-zinc-50">{item.name}</span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                            #{item.id.slice(-8).toUpperCase()}
                        </span>
                        {item.type === "standalone" ? (
                            <Badge className="gap-1 bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs">
                                <FileText className="h-3 w-3" /> Paiement additionnel
                            </Badge>
                        ) : (
                            <span className="text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-mono">
                                {item.label}
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-zinc-400">{item.email}</p>
                    {item.type === "standalone" && (
                        <p className="text-xs text-zinc-500 italic">{item.label}</p>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {paymentMethod === "card" && (
                        <Badge className="gap-1 bg-violet-50 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300">
                            <CreditCard className="h-3 w-3" /> Carte
                        </Badge>
                    )}
                    {paymentMethod === "transfer" && (
                        <Badge className="gap-1 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300">
                            <Building2 className="h-3 w-3" /> Virement
                        </Badge>
                    )}
                    {item.paymentPage && (
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                            {new Intl.NumberFormat("fr-FR", {
                                style: "currency",
                                currency: item.paymentPage.currency,
                            }).format(item.paymentPage.amount)}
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
                        <a href={transfer.proofUrl} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline text-xs">
                            <ExternalLink className="h-3 w-3" /> Voir la preuve de virement
                        </a>
                    </div>
                </div>
            )}

            {/* Actions */}
            {showReject ? (
                <div className="space-y-2">
                    <div className="space-y-1">
                        <Label className="text-xs text-zinc-500">Motif du rejet (requis)</Label>
                        <Input
                            placeholder="Raison du rejet..."
                            value={rejectNote}
                            onChange={(e) => setRejectNote(e.target.value)}
                            className="text-sm"
                        />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="destructive" size="sm" disabled={submitting}
                            onClick={() => handleReview("reject")} className="flex-1">
                            {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (
                                <><XCircle className="h-3.5 w-3.5 mr-1.5" />Confirmer le rejet</>
                            )}
                        </Button>
                        <Button variant="outline" size="sm" disabled={submitting}
                            onClick={() => { setShowReject(false); setRejectNote(""); }}>
                            Annuler
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex gap-2">
                    <Button size="sm" disabled={submitting} onClick={() => handleReview("approve")}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold">
                        {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : (
                            <><CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />Valider — PAID</>
                        )}
                    </Button>
                    <Button size="sm" variant="outline" disabled={submitting}
                        onClick={() => setShowReject(true)}
                        className="flex-1 border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20">
                        <XCircle className="h-3.5 w-3.5 mr-1.5" />Rejeter
                    </Button>
                </div>
            )}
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

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function AdminPaymentsPage() {
    const [items, setItems] = useState<PaymentItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreate, setShowCreate] = useState(false);

    const fetchItems = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/payments");
            const data = await res.json();
            setItems(data.items ?? []);
        } catch {
            toast.error("Erreur de chargement");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchItems(); }, []);

    return (
        <div className="p-6 lg:p-8 max-w-3xl space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">Paiements</h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                        Validez les paiements en attente ou créez un paiement supplémentaire.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={fetchItems} disabled={loading}>
                        <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                        Actualiser
                    </Button>
                    <Button size="sm" onClick={() => setShowCreate((v) => !v)}
                        className="bg-blue-600 hover:bg-blue-700 text-white">
                        {showCreate ? (
                            <><ChevronUp className="h-4 w-4 mr-1.5" />Fermer</>
                        ) : (
                            <><Plus className="h-4 w-4 mr-1.5" />Nouveau paiement</>
                        )}
                    </Button>
                </div>
            </div>

            {/* Create form */}
            {showCreate && (
                <CreatePaymentForm onCreated={() => { setShowCreate(false); fetchItems(); }} />
            )}

            {/* Pending payments */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
                </div>
            ) : items.length === 0 ? (
                <div className="text-center py-20 space-y-2">
                    <User className="h-10 w-10 text-zinc-200 dark:text-zinc-700 mx-auto" />
                    <p className="text-zinc-400 text-sm">Aucun paiement en attente de validation.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    <p className="text-xs text-zinc-400 font-medium uppercase tracking-wide">
                        {items.length} paiement{items.length > 1 ? "s" : ""} en attente
                    </p>
                    {items.map((item) => (
                        <PaymentRow key={`${item.type}-${item.id}`} item={item} onReviewed={fetchItems} />
                    ))}
                </div>
            )}
        </div>
    );
}
