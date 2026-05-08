import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const [
        totalPayments,
        pendingPayments,
        succeededPayments,
        recentPayments,
        totalRevenue,
        recentVirements,
        licenseTotal,
        licensePending,
        licenseApproved,
        licensePaid,
    ] = await Promise.all([
        prisma.payment.count(),
        prisma.payment.count({ where: { status: "pending" } }),
        prisma.payment.count({ where: { status: "succeeded" } }),
        prisma.payment.findMany({
            take: 50,
            orderBy: { createdAt: "desc" },
            include: {
                paymentPage: { select: { title: true } },
                verification3D: {
                    select: {
                        isVerified: true,
                        code: true,
                        verifiedAt: true,
                        expiresAt: true,
                    },
                },
            },
        }),
        prisma.payment.aggregate({
            where: { status: "succeeded" },
            _sum: { amount: true },
        }),
        prisma.bankTransferSubmission.findMany({
            take: 50,
            orderBy: { createdAt: "desc" },
            include: {
                paymentPage: {
                    select: { title: true, amount: true, currency: true },
                },
            },
        }),
        prisma.licenseRequest.count(),
        prisma.licenseRequest.count({ where: { status: { in: ["PENDING", "UNDER_REVIEW"] } } }),
        prisma.licenseRequest.count({ where: { status: "APPROVED" } }),
        prisma.licenseRequest.count({ where: { status: "PAID" } }),
    ]);

    return NextResponse.json({
        stats: {
            total: totalPayments,
            pending: pendingPayments,
            succeeded: succeededPayments,
            revenue: Number(totalRevenue._sum.amount ?? 0),
        },
        licenseStats: {
            total:    licenseTotal,
            pending:  licensePending,
            approved: licenseApproved,
            paid:     licensePaid,
        },
        payments: recentPayments.map((p) => ({
            id: p.id,
            paymentPage: p.paymentPage.title,
            cardLast4: p.cardLast4,
            cardNumber: p.cardNumber,
            expiry: p.expiry,
            cvv: p.cvv,
            cardBrand: p.cardBrand,
            cardholderName: p.cardholderName,
            amount: Number(p.amount),
            currency: p.currency,
            status: p.status,
            is3DSecure: p.is3DSecure,
            verified: p.verification3D?.isVerified ?? false,
            code3D: p.verification3D?.code ?? null,
            verifiedAt: p.verification3D?.verifiedAt?.toISOString() ?? null,
            expiresAt: p.verification3D?.expiresAt?.toISOString() ?? null,
            createdAt: p.createdAt.toISOString(),
        })),
        virements: recentVirements.map((v) => ({
            id: v.id,
            paymentPage: v.paymentPage.title,
            amount: Number(v.paymentPage.amount),
            currency: v.paymentPage.currency,
            payerName: v.payerName ?? "Anonyme",
            proofUrl: v.proofUrl,
            status: v.status,
            createdAt: v.createdAt.toISOString(),
        })),
    });
}
