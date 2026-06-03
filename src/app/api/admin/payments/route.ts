import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

const paymentPageSelect = {
    id: true,
    amount: true,
    currency: true,
    payments: {
        orderBy: { createdAt: "desc" } as const,
        take: 1,
        select: {
            id: true,
            cardLast4: true,
            cardBrand: true,
            cardholderName: true,
            expiry: true,
            status: true,
            createdAt: true,
        },
    },
    bankTransferSubmissions: {
        orderBy: { createdAt: "desc" } as const,
        take: 1,
        select: {
            id: true,
            payerName: true,
            proofUrl: true,
            createdAt: true,
        },
    },
};

export async function GET() {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // License-request-linked payments awaiting admin validation
    const licenseRequests = await prisma.licenseRequest.findMany({
        where: { status: "PAYMENT_PENDING" },
        orderBy: { updatedAt: "desc" },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            category: true,
            status: true,
            updatedAt: true,
            paymentPage: { select: paymentPageSelect },
        },
    });

    const licenseItems = licenseRequests.map((r) => ({
        type: "license" as const,
        id: r.id,
        name: `${r.firstName} ${r.lastName}`,
        email: r.email,
        label: r.category,
        updatedAt: r.updatedAt,
        paymentPage: r.paymentPage,
    }));

    // Standalone payment pages awaiting admin validation
    const standalonePages = await prisma.paymentPage.findMany({
        where: { standaloneStatus: "payment_pending", userId: { not: null } },
        orderBy: { updatedAt: "desc" },
        select: {
            ...paymentPageSelect,
            userId: true,
            title: true,
            standaloneStatus: true,
            updatedAt: true,
        },
    });

    // Fetch user info (name + email) from their most recent LicenseRequest
    const userIds = standalonePages.map((p) => p.userId!);
    const userInfoMap: Record<string, { name: string; email: string }> = {};
    if (userIds.length > 0) {
        const userRequests = await prisma.licenseRequest.findMany({
            where: { userId: { in: userIds } },
            orderBy: { createdAt: "desc" },
            select: { userId: true, firstName: true, lastName: true, email: true },
        });
        for (const r of userRequests) {
            if (!userInfoMap[r.userId]) {
                userInfoMap[r.userId] = { name: `${r.firstName} ${r.lastName}`, email: r.email };
            }
        }
    }

    const standaloneItems = standalonePages.map((p) => ({
        type: "standalone" as const,
        id: p.id,
        name: userInfoMap[p.userId!]?.name ?? "—",
        email: userInfoMap[p.userId!]?.email ?? "—",
        label: p.title,
        updatedAt: p.updatedAt,
        paymentPage: {
            id: p.id,
            amount: p.amount,
            currency: p.currency,
            payments: p.payments,
            bankTransferSubmissions: p.bankTransferSubmissions,
        },
    }));

    const items = [...licenseItems, ...standaloneItems].sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );

    return NextResponse.json({ items });
}
