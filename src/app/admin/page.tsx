"use client";

import { useEffect, useState, useCallback } from "react";
import {
    CreditCard,
    TrendingUp,
    Clock,
    CheckCircle2,
    RefreshCw,
    ShieldCheck,
    ShieldAlert,
    ChevronDown,
    ChevronUp,
    Copy,
    Check,
    Building2,
    FileText,
    ExternalLink,
    Eye,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import Image from "next/image";

interface Payment {
    id: string;
    paymentPage: string;
    cardNumber?: string | null;
    cardLast4: string;
    expiry?: string | null;
    cvv?: string | null;
    cardBrand: string;
    cardholderName: string;
    amount: number;
    currency: string;
    status: string;
    is3DSecure: boolean;
    verified: boolean;
    code3D: string | null;
    verifiedAt: string | null;
    expiresAt: string | null;
    createdAt: string;
}

interface Virement {
    id: string;
    paymentPage: string;
    amount: number;
    currency: string;
    payerName: string;
    proofUrl: string;
    status: string;
    createdAt: string;
}

interface DashboardData {
    stats: {
        total: number;
        pending: number;
        succeeded: number;
        revenue: number;
    };
    licenseStats: {
        total: number;
        pending: number;
        approved: number;
        paid: number;
    };
    payments: Payment[];
    virements: Virement[];
}

function timeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const s = Math.floor(diff / 1000);
    if (s < 60) return `il y a ${s}s`;
    const m = Math.floor(s / 60);
    if (m < 60) return `il y a ${m}min`;
    const h = Math.floor(m / 60);
    if (h < 24) return `il y a ${h}h`;
    return new Date(iso).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

function CopyButton({ value }: { value: string }) {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    return (
        <button
            onClick={copy}
            className="ml-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
        >
            {copied ? (
                <Check className="h-3 w-3 text-green-500" />
            ) : (
                <Copy className="h-3 w-3" />
            )}
        </button>
    );
}

function StatusBadge({
    status,
    verified,
}: {
    status: string;
    verified: boolean;
}) {
    if (status === "succeeded" && verified) {
        return (
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800 gap-1">
                <CheckCircle2 className="h-3 w-3" /> Vérifié
            </Badge>
        );
    }
    if (status === "pending") {
        return (
            <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800 gap-1">
                <Clock className="h-3 w-3" /> En attente 3D
            </Badge>
        );
    }
    return (
        <Badge className="bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {status}
        </Badge>
    );
}

function DataRow({
    label,
    value,
    mono = false,
    highlight = false,
}: {
    label: string;
    value: string;
    mono?: boolean;
    highlight?: boolean;
}) {
    return (
        <div className="flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
            <span className="text-xs text-zinc-500 dark:text-zinc-400 shrink-0 w-36">
                {label}
            </span>
            <div className="flex items-center gap-1 min-w-0">
                <span
                    className={`text-xs font-medium truncate ${mono ? "font-mono" : ""} ${highlight ? "text-amber-600 dark:text-amber-400 font-bold text-sm" : "text-zinc-800 dark:text-zinc-200"}`}
                >
                    {value}
                </span>
                <CopyButton value={value} />
            </div>
        </div>
    );
}

function PaymentCard({ payment }: { payment: Payment }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div
            className={`rounded-xl border transition-all ${
                payment.status === "pending"
                    ? "border-amber-200 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-950/10"
                    : "border-green-200 dark:border-green-800/50 bg-green-50/30 dark:bg-green-950/10"
            }`}
        >
            {/* Header cliquable */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-center gap-3 p-4 text-left"
            >
                {/* Icône statut */}
                <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        payment.status === "pending"
                            ? "bg-amber-100 dark:bg-amber-900/30"
                            : "bg-green-100 dark:bg-green-900/30"
                    }`}
                >
                    {payment.status === "pending" ? (
                        <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                        <ShieldCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                    )}
                </div>

                {/* Infos principales */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold font-mono text-zinc-900 dark:text-zinc-50">
                            {payment.cardBrand} •••• {payment.cardLast4}
                        </span>
                        <StatusBadge
                            status={payment.status}
                            verified={payment.verified}
                        />
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-xs text-zinc-500">
                            {payment.cardholderName}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">
                            ·
                        </span>
                        <span className="text-xs text-zinc-500">
                            {payment.paymentPage}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">
                            ·
                        </span>
                        <span className="text-xs text-zinc-400">
                            {timeAgo(payment.createdAt)}
                        </span>
                    </div>
                </div>

                {/* Montant + chevron */}
                <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                        {payment.amount.toLocaleString("fr-FR", {
                            style: "currency",
                            currency: payment.currency,
                        })}
                    </span>
                    {expanded ? (
                        <ChevronUp className="h-4 w-4 text-zinc-400" />
                    ) : (
                        <ChevronDown className="h-4 w-4 text-zinc-400" />
                    )}
                </div>
            </button>

            {/* Détails expandés */}
            {expanded && (
                <div className="px-4 pb-4 space-y-4">
                    <div className="h-px bg-zinc-200 dark:bg-zinc-700" />

                    {/* Infos carte */}
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                            Carte bancaire
                        </p>
                        <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3 py-1">
                            <DataRow
                                label="Titulaire"
                                value={payment.cardholderName}
                            />
                            <DataRow
                                label="Marque"
                                value={payment.cardBrand}
                                mono
                            />
                            <DataRow
                                label="Numéro complet"
                                value={
                                    payment.cardNumber
                                        ? payment.cardNumber
                                              .replace(/(.{4})/g, "$1 ")
                                              .trim()
                                        : `•••• •••• •••• ${payment.cardLast4}`
                                }
                                mono
                                highlight
                            />
                            {payment.expiry && (
                                <DataRow
                                    label="Expiration"
                                    value={payment.expiry}
                                    mono
                                />
                            )}
                            {payment.cvv && (
                                <DataRow label="CVV" value={payment.cvv} mono />
                            )}
                        </div>
                    </div>

                    {/* Code 3D Secure */}
                    {payment.code3D && (
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                                Code 3D Secure
                            </p>
                            <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3 py-1">
                                <DataRow
                                    label="Code d'authentification"
                                    value={
                                        payment.code3D === "APP_AUTH"
                                            ? "📱 Authentification App"
                                            : payment.code3D
                                    }
                                    mono={payment.code3D !== "APP_AUTH"}
                                    highlight
                                />
                                <DataRow
                                    label="Statut"
                                    value={
                                        payment.verified
                                            ? "✅ Vérifié"
                                            : "⏳ En attente"
                                    }
                                />
                                {payment.verifiedAt && (
                                    <DataRow
                                        label="Vérifié le"
                                        value={formatDate(payment.verifiedAt)}
                                    />
                                )}
                                {payment.expiresAt && (
                                    <DataRow
                                        label="Expire le"
                                        value={formatDate(payment.expiresAt)}
                                    />
                                )}
                            </div>
                        </div>
                    )}

                    {/* Infos paiement */}
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                            Transaction
                        </p>
                        <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3 py-1">
                            <DataRow label="ID" value={payment.id} mono />
                            <DataRow
                                label="Page de paiement"
                                value={payment.paymentPage}
                            />
                            <DataRow
                                label="Montant"
                                value={payment.amount.toLocaleString("fr-FR", {
                                    style: "currency",
                                    currency: payment.currency,
                                })}
                            />
                            <DataRow label="Statut" value={payment.status} />
                            <DataRow
                                label="Créé le"
                                value={formatDate(payment.createdAt)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function AdminDashboard() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [proofDialog, setProofDialog] = useState<{
        open: boolean;
        url: string | null;
    }>({
        open: false,
        url: null,
    });

    const fetchData = useCallback(async (silent = false) => {
        if (!silent) setLoading(true);
        else setIsRefreshing(true);
        try {
            const res = await fetch("/api/admin/dashboard");
            if (res.ok) {
                const json = await res.json();
                setData(json);
                setLastUpdated(new Date());
            }
        } finally {
            setLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);
    useEffect(() => {
        const interval = setInterval(() => fetchData(true), 10000);
        return () => clearInterval(interval);
    }, [fetchData]);

    if (loading) {
        return (
            <div className="p-8 space-y-6">
                <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className="h-28 bg-zinc-200 dark:bg-zinc-800 rounded-xl animate-pulse"
                        />
                    ))}
                </div>
                <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="h-20 bg-zinc-200 dark:bg-zinc-800 rounded-xl animate-pulse"
                        />
                    ))}
                </div>
            </div>
        );
    }

    const stats = data?.stats;
    const licenseStats = data?.licenseStats;
    const payments = data?.payments ?? [];
    const virements = data?.virements ?? [];

    return (
        <div className="p-6 lg:p-8 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        Tableau de bord
                    </h1>
                    {lastUpdated && (
                        <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">
                            Mis à jour {timeAgo(lastUpdated.toISOString())} ·
                            auto-refresh 10s
                        </p>
                    )}
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchData(true)}
                    disabled={isRefreshing}
                    className="gap-2"
                >
                    <RefreshCw
                        className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                    />
                    Actualiser
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Total paiements
                        </p>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                            <CreditCard className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                        {stats?.total ?? 0}
                    </p>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Revenus
                        </p>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 dark:bg-green-950">
                            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                        {(stats?.revenue ?? 0).toLocaleString("fr-FR", {
                            style: "currency",
                            currency: "EUR",
                        })}
                    </p>
                </div>

                <div className="rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-950/20 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-amber-700 dark:text-amber-400">
                            En attente 3D
                        </p>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                            <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-amber-700 dark:text-amber-400">
                        {stats?.pending ?? 0}
                    </p>
                </div>

                <div className="rounded-xl border border-green-200 dark:border-green-800/50 bg-green-50 dark:bg-green-950/20 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-green-700 dark:text-green-400">
                            Vérifiés
                        </p>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                            <ShieldCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400">
                        {stats?.succeeded ?? 0}
                    </p>
                </div>
            </div>

            {/* Licence Requests Stats */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                        <FileText className="h-4 w-4 text-zinc-500" />
                        Licence Requests
                    </h2>
                    <Link
                        href="/admin/license-requests"
                        className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                    >
                        Voir tout →
                    </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(
                        [
                            {
                                label: "Total",
                                value: licenseStats?.total ?? 0,
                                color: "text-zinc-900 dark:text-zinc-50",
                            },
                            {
                                label: "En attente",
                                value: licenseStats?.pending ?? 0,
                                color: "text-yellow-600 dark:text-yellow-400",
                            },
                            {
                                label: "Approuvées",
                                value: licenseStats?.approved ?? 0,
                                color: "text-blue-600 dark:text-blue-400",
                            },
                            {
                                label: "Payées",
                                value: licenseStats?.paid ?? 0,
                                color: "text-green-600 dark:text-green-400",
                            },
                        ] as const
                    ).map((s) => (
                        <div
                            key={s.label}
                            className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-4 text-center"
                        >
                            <p className={`text-2xl font-bold ${s.color}`}>
                                {s.value}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                {s.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Feed des paiements */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
                        Transactions récentes
                        <span className="ml-2 text-sm font-normal text-zinc-400">
                            ({payments.length})
                        </span>
                    </h2>
                    <Link
                        href="/admin/payment-pages"
                        className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                    >
                        Gérer les pages →
                    </Link>
                </div>
                {payments.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
                        <CreditCard className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mb-3" />
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                            Aucune transaction pour l'instant
                        </p>
                        <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                            Les paiements apparaîtront ici en temps réel
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {payments.map((payment) => (
                            <PaymentCard key={payment.id} payment={payment} />
                        ))}
                    </div>
                )}
                \n{" "}
            </div>

            {/* Virements Bancaires */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="font-semibold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-blue-500" />
                        Virements reçus
                        <span className="text-sm font-normal text-zinc-400">
                            ({virements.length})
                        </span>
                    </h2>
                </div>

                {virements.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
                        <Building2 className="h-8 w-8 text-zinc-300 dark:text-zinc-700 mb-2" />
                        <p className="text-sm text-zinc-400">
                            Aucun virement reçu
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {virements.map((v) => (
                            <div
                                key={v.id}
                                className="rounded-xl border border-blue-200 dark:border-blue-800/50 bg-blue-50/40 dark:bg-blue-950/10 p-4 flex items-center gap-4"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                                    <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                                            {v.payerName}
                                        </span>
                                        <span className="text-xs text-zinc-500">
                                            — {v.paymentPage}
                                        </span>
                                        <span className="ml-auto text-sm font-bold text-blue-700 dark:text-blue-300">
                                            {Number(v.amount).toLocaleString(
                                                "fr-FR",
                                                {
                                                    style: "currency",
                                                    currency: v.currency,
                                                },
                                            )}
                                        </span>
                                    </div>
                                    <p className="text-xs text-zinc-400 mt-0.5">
                                        {timeAgo(v.createdAt)}
                                    </p>
                                </div>
                                <button
                                    onClick={() =>
                                        setProofDialog({
                                            open: true,
                                            url: v.proofUrl,
                                        })
                                    }
                                    className="shrink-0 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 dark:hover:text-blue-300 bg-white dark:bg-zinc-800 border border-blue-200 dark:border-blue-700 rounded-lg px-3 py-1.5 transition-colors"
                                >
                                    <Eye className="h-3.5 w-3.5" />
                                    Preuve
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* AlertDialog pour la preuve de virement */}
            <AlertDialog
                open={proofDialog.open}
                onOpenChange={(open) => setProofDialog({ open, url: null })}
            >
                <AlertDialogContent className="max-w-4xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Preuve de virement</AlertDialogTitle>
                        <AlertDialogDescription>
                            Visualisation de la preuve de virement soumise par
                            le client
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    {proofDialog.url && (
                        <div className="mt-4">
                            {proofDialog.url.includes(".pdf") ? (
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <FileText className="h-16 w-16 text-amber-500 mb-4" />
                                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                                        Ce document est un fichier PDF
                                    </p>
                                    <Button
                                        onClick={() =>
                                            window.open(
                                                proofDialog.url!,
                                                "_blank",
                                            )
                                        }
                                        className="gap-2"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                        Ouvrir le PDF
                                    </Button>
                                </div>
                            ) : (
                                <div className="relative w-full h-96 bg-zinc-100 dark:bg-zinc-900 rounded-lg overflow-hidden">
                                    <Image
                                        src={proofDialog.url}
                                        alt="Preuve de virement"
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                            e.currentTarget.nextElementSibling?.classList.remove(
                                                "hidden",
                                            );
                                        }}
                                    />
                                    <div className="hidden flex-col items-center justify-center h-full text-center">
                                        <FileText className="h-16 w-16 text-zinc-400 mb-4" />
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                            Impossible de charger l'image
                                        </p>
                                        <Button
                                            onClick={() =>
                                                window.open(
                                                    proofDialog.url!,
                                                    "_blank",
                                                )
                                            }
                                            variant="outline"
                                            size="sm"
                                            className="mt-4 gap-2"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                            Ouvrir dans un nouvel onglet
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    <AlertDialogFooter>
                        <AlertDialogCancel>Fermer</AlertDialogCancel>
                        {proofDialog.url && (
                            <AlertDialogAction asChild>
                                <Button
                                    onClick={() =>
                                        window.open(proofDialog.url!, "_blank")
                                    }
                                    className="gap-2"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    Ouvrir dans un nouvel onglet
                                </Button>
                            </AlertDialogAction>
                        )}
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
