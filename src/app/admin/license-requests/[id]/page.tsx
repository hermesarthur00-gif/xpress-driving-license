"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
    ArrowLeft, CheckCircle2, XCircle, Clock, FileText,
    ExternalLink, Loader2, User, MapPin, Car, CreditCard,
} from "lucide-react";

const CURRENCIES = ["EUR", "GBP", "USD", "CHF", "PLN"] as const;

interface Request {
    id: string;
    firstName: string; lastName: string; email: string; phone: string;
    dateOfBirth: string; nationality: string;
    address: string; city: string; postalCode: string; country: string;
    category: string; hasPreviousLicense: boolean; previousLicenseCountry?: string;
    proofOfIdentityUrl: string; proofOfAddressUrl: string; photoUrl: string;
    status: string; adminNote?: string; reviewedAt?: string; locale: string;
    createdAt: string;
    paymentPage?: { id: string; amount: number; currency: string };
}

const STATUS_CFG = {
    PENDING:      { label: "Pending",      color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800", icon: Clock },
    UNDER_REVIEW: { label: "Under Review", color: "text-blue-600 dark:text-blue-400",    bg: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",         icon: Clock },
    APPROVED:     { label: "Approved",     color: "text-green-600 dark:text-green-400",  bg: "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800",     icon: CheckCircle2 },
    REJECTED:     { label: "Rejected",     color: "text-red-600 dark:text-red-400",      bg: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800",             icon: XCircle },
} as const;

function DocLink({ url, label }: { url: string; label: string }) {
    const isPdf = url.toLowerCase().includes(".pdf");
    return (
        <a href={url} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
        >
            {isPdf ? <FileText className="h-3.5 w-3.5 text-red-500" /> : <ExternalLink className="h-3.5 w-3.5 text-blue-500" />}
            {label}
        </a>
    );
}

export default function ReviewRequestPage() {
    const { id } = useParams<{ id: string }>();
    const router  = useRouter();

    const [req, setReq]           = useState<Request | null>(null);
    const [loading, setLoading]   = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Approve form state
    const [amount, setAmount]     = useState("");
    const [currency, setCurrency] = useState("EUR");
    const [approveNote, setApproveNote] = useState("");

    // Reject form state
    const [rejectNote, setRejectNote] = useState("");

    useEffect(() => {
        fetch(`/api/admin/license-requests/${id}`)
            .then((r) => r.json())
            .then((d) => { setReq(d); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    const handleReview = async (action: "approve" | "reject") => {
        if (action === "approve" && (!amount || isNaN(parseFloat(amount)))) {
            toast.error("Please enter a valid amount");
            return;
        }
        if (action === "reject" && !rejectNote.trim()) {
            toast.error("A reason is required for rejection");
            return;
        }

        setSubmitting(true);
        try {
            const body = action === "approve"
                ? { action, amount: parseFloat(amount), currency, note: approveNote || undefined }
                : { action, note: rejectNote };

            const res = await fetch(`/api/admin/license-requests/${id}/review`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            if (!res.ok) { const e = await res.json(); throw new Error(e.error); }

            toast.success(action === "approve" ? "Application approved — payment page created" : "Application rejected");
            router.push("/admin/license-requests");
        } catch (err: any) {
            toast.error(err.message ?? "Something went wrong");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return (
        <div className="p-8 flex items-center justify-center min-h-64">
            <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
        </div>
    );

    if (!req) return (
        <div className="p-8 text-center text-zinc-500">Request not found.</div>
    );

    const cfg  = STATUS_CFG[req.status as keyof typeof STATUS_CFG] ?? STATUS_CFG.PENDING;
    const Icon = cfg.icon;
    const reviewed = req.status === "APPROVED" || req.status === "REJECTED";

    return (
        <div className="p-6 lg:p-8 max-w-4xl space-y-6">
            {/* Back + header */}
            <div className="flex items-start gap-4">
                <Link href="/admin/license-requests"
                    className="mt-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                            {req.firstName} {req.lastName}
                        </h1>
                        <Badge className={`${cfg.bg} border gap-1 text-xs`}>
                            <Icon className={`h-3 w-3 ${cfg.color}`} />
                            <span className={cfg.color}>{cfg.label}</span>
                        </Badge>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                            #{req.id.slice(-8).toUpperCase()}
                        </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                        Submitted {new Date(req.createdAt).toLocaleString("en-GB")} · locale: {req.locale}
                    </p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Left — applicant details */}
                <div className="space-y-4">
                    <Section icon={User} title="Personal Information">
                        <Row label="Full name"    value={`${req.firstName} ${req.lastName}`} />
                        <Row label="Email"        value={req.email} />
                        <Row label="Phone"        value={req.phone} />
                        <Row label="Date of birth" value={new Date(req.dateOfBirth).toLocaleDateString("en-GB")} />
                        <Row label="Nationality"  value={req.nationality} />
                    </Section>

                    <Section icon={MapPin} title="Address">
                        <Row label="Address"     value={req.address} />
                        <Row label="City"        value={`${req.city}, ${req.postalCode}`} />
                        <Row label="Country"     value={req.country} />
                    </Section>

                    <Section icon={Car} title="Licence Details">
                        <Row label="Category"         value={req.category} mono />
                        <Row label="Has prev. licence" value={req.hasPreviousLicense ? "Yes" : "No"} />
                        {req.previousLicenseCountry && (
                            <Row label="Issued in" value={req.previousLicenseCountry} />
                        )}
                    </Section>

                    <Section icon={FileText} title="Documents">
                        <div className="flex flex-col gap-2 mt-1">
                            <DocLink url={req.proofOfIdentityUrl} label="Proof of Identity" />
                            <DocLink url={req.proofOfAddressUrl}  label="Proof of Address" />
                            <DocLink url={req.photoUrl}           label="Passport Photo" />
                        </div>
                    </Section>
                </div>

                {/* Right — review panel */}
                <div className="space-y-4">
                    {reviewed ? (
                        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
                            <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">Review Summary</h2>
                            {req.reviewedAt && (
                                <Row label="Reviewed at" value={new Date(req.reviewedAt).toLocaleString("en-GB")} />
                            )}
                            {req.adminNote && (
                                <div>
                                    <p className="text-xs text-zinc-400 mb-1">Note</p>
                                    <p className="text-sm text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800 rounded-lg p-3">
                                        {req.adminNote}
                                    </p>
                                </div>
                            )}
                            {req.paymentPage && (
                                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                                    <p className="text-xs text-zinc-400 mb-2">Payment Page</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                                            {new Intl.NumberFormat("en-GB", {
                                                style: "currency",
                                                currency: req.paymentPage.currency,
                                            }).format(req.paymentPage.amount)}
                                        </span>
                                        <a href={`/pay/${req.paymentPage.id}`} target="_blank" rel="noreferrer">
                                            <Button size="sm" variant="outline" className="gap-1.5">
                                                <CreditCard className="h-3.5 w-3.5" /> Open
                                            </Button>
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Approve */}
                            <div className="rounded-xl border border-green-200 dark:border-green-800/50 bg-green-50/50 dark:bg-green-950/10 p-6 space-y-4">
                                <h2 className="font-semibold text-green-800 dark:text-green-300 flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4" /> Approve Application
                                </h2>
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-zinc-600 dark:text-zinc-400">Amount</Label>
                                            <Input
                                                type="number" min="1" step="0.01"
                                                placeholder="250.00"
                                                value={amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                className="bg-white dark:bg-zinc-900"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-zinc-600 dark:text-zinc-400">Currency</Label>
                                            <Select value={currency} onValueChange={setCurrency}>
                                                <SelectTrigger className="bg-white dark:bg-zinc-900">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {CURRENCIES.map((c) => (
                                                        <SelectItem key={c} value={c}>{c}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-zinc-600 dark:text-zinc-400">Note (optional)</Label>
                                        <Input
                                            placeholder="Any message for the applicant..."
                                            value={approveNote}
                                            onChange={(e) => setApproveNote(e.target.value)}
                                            className="bg-white dark:bg-zinc-900"
                                        />
                                    </div>
                                    <Button
                                        onClick={() => handleReview("approve")}
                                        disabled={submitting}
                                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
                                    >
                                        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                            <><CheckCircle2 className="h-4 w-4 mr-2" />Approve & Create Payment Page</>
                                        )}
                                    </Button>
                                </div>
                            </div>

                            {/* Reject */}
                            <div className="rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50/50 dark:bg-red-950/10 p-6 space-y-4">
                                <h2 className="font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
                                    <XCircle className="h-4 w-4" /> Reject Application
                                </h2>
                                <div className="space-y-3">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-zinc-600 dark:text-zinc-400">Reason (required)</Label>
                                        <Input
                                            placeholder="Explain why the application is rejected..."
                                            value={rejectNote}
                                            onChange={(e) => setRejectNote(e.target.value)}
                                            className="bg-white dark:bg-zinc-900"
                                        />
                                    </div>
                                    <Button
                                        onClick={() => handleReview("reject")}
                                        disabled={submitting}
                                        variant="destructive"
                                        className="w-full font-semibold"
                                    >
                                        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                            <><XCircle className="h-4 w-4 mr-2" />Reject Application</>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
    return (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-2">
                <Icon className="h-3.5 w-3.5" />{title}
            </h3>
            <div className="space-y-1.5">{children}</div>
        </div>
    );
}

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
    return (
        <div className="flex items-center justify-between py-1 border-b border-zinc-50 dark:border-zinc-800 last:border-0">
            <span className="text-xs text-zinc-400">{label}</span>
            <span className={`text-xs font-medium text-zinc-800 dark:text-zinc-200 ${mono ? "font-mono" : ""}`}>{value}</span>
        </div>
    );
}
