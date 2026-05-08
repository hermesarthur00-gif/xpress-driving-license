import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, FileText, ArrowRight } from "lucide-react";

const STATUS_CFG = {
    PENDING:      { label: "Pending",      color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800/50", icon: Clock },
    UNDER_REVIEW: { label: "Under Review", color: "text-blue-600 dark:text-blue-400",    bg: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/50",     icon: Clock },
    APPROVED:     { label: "Approved",     color: "text-green-600 dark:text-green-400",  bg: "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/50", icon: CheckCircle2 },
    REJECTED:     { label: "Rejected",     color: "text-red-600 dark:text-red-400",      bg: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800/50",         icon: XCircle },
} as const;

export default async function LicenseRequestsPage() {
    const { sessionClaims } = await auth();
    if (sessionClaims?.publicMetadata?.role !== "admin") redirect("/");

    const requests = await prisma.licenseRequest.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            id: true, firstName: true, lastName: true, email: true,
            category: true, country: true, status: true, locale: true,
            createdAt: true, reviewedAt: true,
            paymentPage: { select: { amount: true, currency: true } },
        },
    });

    const counts = {
        total:    requests.length,
        pending:  requests.filter((r) => r.status === "PENDING" || r.status === "UNDER_REVIEW").length,
        approved: requests.filter((r) => r.status === "APPROVED").length,
        rejected: requests.filter((r) => r.status === "REJECTED").length,
    };

    return (
        <div className="p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    Licence Requests
                </h1>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Review and process driving licence applications
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {([
                    { label: "Total",    value: counts.total,    color: "text-zinc-900 dark:text-zinc-50" },
                    { label: "Pending",  value: counts.pending,  color: "text-yellow-600 dark:text-yellow-400" },
                    { label: "Approved", value: counts.approved, color: "text-green-600 dark:text-green-400" },
                    { label: "Rejected", value: counts.rejected, color: "text-red-600 dark:text-red-400" },
                ] as const).map((s) => (
                    <div key={s.label} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">{s.label}</p>
                        <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Table */}
            {requests.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center">
                    <FileText className="h-10 w-10 text-zinc-300 dark:text-zinc-700 mb-3" />
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">No applications yet</p>
                </div>
            ) : (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                                <th className="text-left px-4 py-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Applicant</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider hidden md:table-cell">Category</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider hidden lg:table-cell">Country</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Status</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider hidden lg:table-cell">Submitted</th>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                            {requests.map((req) => {
                                const cfg  = STATUS_CFG[req.status as keyof typeof STATUS_CFG] ?? STATUS_CFG.PENDING;
                                const Icon = cfg.icon;
                                return (
                                    <tr key={req.id} className="bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                                        <td className="px-4 py-3">
                                            <p className="font-medium text-zinc-900 dark:text-zinc-50">
                                                {req.firstName} {req.lastName}
                                            </p>
                                            <p className="text-xs text-zinc-400 truncate max-w-[180px]">{req.email}</p>
                                        </td>
                                        <td className="px-4 py-3 hidden md:table-cell">
                                            <span className="font-mono text-xs px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                                                {req.category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400 hidden lg:table-cell">{req.country}</td>
                                        <td className="px-4 py-3">
                                            <Badge className={`${cfg.bg} border gap-1 text-xs font-medium`}>
                                                <Icon className={`h-3 w-3 ${cfg.color}`} />
                                                <span className={cfg.color}>{cfg.label}</span>
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-zinc-400 hidden lg:table-cell">
                                            {new Date(req.createdAt).toLocaleDateString("en-GB")}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link
                                                href={`/admin/license-requests/${req.id}`}
                                                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
                                            >
                                                Review <ArrowRight className="h-3 w-3" />
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
