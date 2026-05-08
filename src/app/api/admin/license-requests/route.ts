import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    const { sessionClaims } = await auth();
    if (sessionClaims?.publicMetadata?.role !== "admin") {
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
