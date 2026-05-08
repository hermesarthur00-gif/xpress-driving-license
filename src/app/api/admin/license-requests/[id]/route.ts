import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { sessionClaims } = await auth();
    if (sessionClaims?.publicMetadata?.role !== "admin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;

    const request = await prisma.licenseRequest.findUnique({
        where: { id },
        include: { paymentPage: { select: { id: true, amount: true, currency: true } } },
    });

    if (!request) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(request);
}
