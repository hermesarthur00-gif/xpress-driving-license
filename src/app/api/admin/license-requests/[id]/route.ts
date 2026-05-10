import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    if (!(await checkIsAdmin())) {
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
