import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

export async function GET() {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const requests = await prisma.licenseRequest.findMany({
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
            paymentPage: {
                select: {
                    id: true,
                    amount: true,
                    currency: true,
                    payments: {
                        orderBy: { createdAt: "desc" },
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
                        orderBy: { createdAt: "desc" },
                        take: 1,
                        select: {
                            id: true,
                            payerName: true,
                            proofUrl: true,
                            createdAt: true,
                        },
                    },
                },
            },
        },
    });

    return NextResponse.json({ requests });
}
