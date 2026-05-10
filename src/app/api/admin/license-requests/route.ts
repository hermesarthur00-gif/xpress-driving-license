import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

export async function GET() {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const requests = await prisma.licenseRequest.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            category: true,
            country: true,
            status: true,
            locale: true,
            createdAt: true,
            reviewedAt: true,
            paymentPage: { select: { id: true, amount: true, currency: true } },
        },
    });

    return NextResponse.json(requests);
}
