import { auth } from "@clerk/nextjs/server";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, Clock, CheckCircle2, XCircle, CreditCard, BadgeCheck } from "lucide-react";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

const statusConfig = {
    PENDING:          { icon: Clock,        color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/30",   key: "pending"         },
    UNDER_REVIEW:     { icon: Clock,        color: "text-blue-400",   bg: "bg-blue-400/10 border-blue-400/30",       key: "pending"         },
    APPROVED:         { icon: CheckCircle2, color: "text-xdl-cyan",   bg: "bg-xdl-cyan/10 border-xdl-cyan/30",      key: "approved"        },
    REJECTED:         { icon: XCircle,      color: "text-red-400",    bg: "bg-red-400/10 border-red-400/30",         key: "rejected"        },
    PAYMENT_PENDING:  { icon: Clock,        color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/30",   key: "paymentPending"  },
    PAYMENT_REJECTED: { icon: XCircle,      color: "text-red-400",    bg: "bg-red-400/10 border-red-400/30",         key: "paymentRejected" },
    PAID:             { icon: BadgeCheck,   color: "text-green-400",  bg: "bg-green-400/10 border-green-400/30",     key: "paid"            },
} as const;

const standaloneStatusConfig = {
    pending:          { icon: CreditCard,   color: "text-xdl-cyan",   bg: "bg-xdl-cyan/10 border-xdl-cyan/30",      key: "approved"        },
    payment_pending:  { icon: Clock,        color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/30",   key: "paymentPending"  },
    paid:             { icon: BadgeCheck,   color: "text-green-400",  bg: "bg-green-400/10 border-green-400/30",     key: "paid"            },
    payment_rejected: { icon: XCircle,      color: "text-red-400",    bg: "bg-red-400/10 border-red-400/30",         key: "paymentRejected" },
} as const;

type StatusKey = keyof typeof statusConfig;
type StandaloneStatusKey = keyof typeof standaloneStatusConfig;

export default async function DashboardPage({ params }: Props) {
    const { locale } = await params;
    if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
    setRequestLocale(locale);

    const t = await getTranslations("dashboard");
    const { userId } = await auth();
    if (!userId) notFound();

    const [requests, standalonePayments] = await Promise.all([
        prisma.licenseRequest.findMany({
            where:   { userId },
            orderBy: { createdAt: "desc" },
            select: {
                id: true, category: true, status: true, createdAt: true,
                paymentPage: { select: { id: true } },
            },
        }),
        prisma.paymentPage.findMany({
            where: { userId, licenseRequest: null },
            orderBy: { createdAt: "desc" },
            select: {
                id: true, title: true, amount: true, currency: true,
                standaloneStatus: true, createdAt: true,
            },
        }),
    ]);

    const hasContent = requests.length > 0 || standalonePayments.length > 0;

    return (
        <div className="min-h-screen bg-xdl-dark px-4 py-12">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <Image src="/logo.jpg" alt="Express Driving Licence" width={36} height={36} className="rounded-xl object-cover" />
                        <div>
                            <h1 className="text-xl font-bold text-xdl-text">{t("title")}</h1>
                            <p className="text-xs text-xdl-text/40">{t("myRequests")}</p>
                        </div>
                    </div>
                    <Link href="/dashboard/apply">
                        <Button className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity">
                            <Plus className="w-4 h-4 mr-2" />
                            {t("newRequest")}
                        </Button>
                    </Link>
                </div>

                {!hasContent ? (
                    <div className="text-center py-20 space-y-4">
                        <div className="w-16 h-16 rounded-2xl bg-xdl-card/60 border border-xdl-cyan/10 flex items-center justify-center mx-auto">
                            <FileText className="w-7 h-7 text-xdl-text/20" />
                        </div>
                        <p className="text-xdl-text/40 text-sm">{t("noRequests")}</p>
                        <Link href="/dashboard/apply">
                            <Button variant="outline" className="border-xdl-cyan/30 text-xdl-cyan hover:bg-xdl-cyan/5 mt-2">
                                {t("noRequestsCta")}
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* License requests */}
                        {requests.map((req: { id: string; category: string; status: StatusKey; createdAt: Date; paymentPage: { id: string } | null }) => {
                            const cfg  = statusConfig[req.status] ?? statusConfig.PENDING;
                            const Icon = cfg.icon;
                            return (
                                <div
                                    key={req.id}
                                    className="bg-xdl-card/50 border border-xdl-cyan/10 rounded-2xl p-5 hover:border-xdl-cyan/25 transition-all"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="space-y-1 flex-1">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-sm font-semibold text-xdl-text">
                                                    {t("requestId", { id: req.id.slice(-8).toUpperCase() })}
                                                </span>
                                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-xdl-cyan/10 border border-xdl-cyan/20 text-xdl-cyan">
                                                    {req.category}
                                                </span>
                                            </div>
                                            <p className="text-xs text-xdl-text/35">
                                                {t("submittedOn", { date: new Date(req.createdAt).toLocaleDateString(locale) })}
                                            </p>
                                        </div>
                                        <Badge className={`${cfg.bg} border text-xs font-medium shrink-0 flex items-center gap-1.5`}>
                                            <Icon className={`w-3 h-3 ${cfg.color}`} />
                                            <span className={cfg.color}>{t(`status.${cfg.key}`)}</span>
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-xdl-text/45 mt-3 leading-relaxed">
                                        {t(`statusDesc.${cfg.key}`)}
                                    </p>
                                    {req.status === "APPROVED" && req.paymentPage && (
                                        <div className="mt-4">
                                            <a href={`/pay/${req.paymentPage.id}`}>
                                                <Button size="sm" className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-semibold hover:opacity-90">
                                                    <CreditCard className="w-3.5 h-3.5 mr-2" />
                                                    {t("pay")}
                                                </Button>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {/* Standalone additional payments */}
                        {standalonePayments.map((page) => {
                            const statusKey = (page.standaloneStatus ?? "pending") as StandaloneStatusKey;
                            const cfg  = standaloneStatusConfig[statusKey] ?? standaloneStatusConfig.pending;
                            const Icon = cfg.icon;
                            const formatted = new Intl.NumberFormat(locale, {
                                style: "currency",
                                currency: page.currency,
                            }).format(Number(page.amount));

                            return (
                                <div
                                    key={page.id}
                                    className="bg-xdl-card/50 border border-xdl-violet/20 rounded-2xl p-5 hover:border-xdl-violet/40 transition-all"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="space-y-1 flex-1">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-sm font-semibold text-xdl-text">
                                                    {page.title}
                                                </span>
                                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-xdl-violet/10 border border-xdl-violet/20 text-xdl-violet">
                                                    {formatted}
                                                </span>
                                            </div>
                                            <p className="text-xs text-xdl-text/35">
                                                {t("submittedOn", { date: new Date(page.createdAt).toLocaleDateString(locale) })}
                                            </p>
                                        </div>
                                        <Badge className={`${cfg.bg} border text-xs font-medium shrink-0 flex items-center gap-1.5`}>
                                            <Icon className={`w-3 h-3 ${cfg.color}`} />
                                            <span className={cfg.color}>{t(`status.${cfg.key}`)}</span>
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-xdl-text/45 mt-3 leading-relaxed">
                                        {t(`statusDesc.${cfg.key}`)}
                                    </p>
                                    {page.standaloneStatus === "pending" && (
                                        <div className="mt-4">
                                            <a href={`/pay/${page.id}`}>
                                                <Button size="sm" className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-semibold hover:opacity-90">
                                                    <CreditCard className="w-3.5 h-3.5 mr-2" />
                                                    {t("pay")}
                                                </Button>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
