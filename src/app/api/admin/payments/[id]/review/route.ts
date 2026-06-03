import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";
import { z } from "zod";

const reviewSchema = z.object({
    action: z.enum(["approve", "reject"]),
    type: z.enum(["license", "standalone"]),
    note: z.string().optional(),
});

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

    const { action, type, note } = parsed.data;

    if (type === "license") {
        const licenseRequest = await prisma.licenseRequest.findUnique({
            where: { id },
            select: { id: true, status: true },
        });
        if (!licenseRequest) return NextResponse.json({ error: "Not found" }, { status: 404 });
        if (licenseRequest.status !== "PAYMENT_PENDING") {
            return NextResponse.json({ error: "Payment is not pending review" }, { status: 400 });
        }
        await prisma.licenseRequest.update({
            where: { id },
            data: {
                status: action === "approve" ? "PAID" : "PAYMENT_REJECTED",
                adminNote: note ?? undefined,
                reviewedAt: new Date(),
            },
        });
    } else {
        const paymentPage = await prisma.paymentPage.findUnique({
            where: { id },
            select: { id: true, standaloneStatus: true },
        });
        if (!paymentPage) return NextResponse.json({ error: "Not found" }, { status: 404 });
        if (paymentPage.standaloneStatus !== "payment_pending") {
            return NextResponse.json({ error: "Payment is not pending review" }, { status: 400 });
        }
        await prisma.paymentPage.update({
            where: { id },
            data: {
                standaloneStatus: action === "approve" ? "paid" : "payment_rejected",
            },
        });
    }

    return NextResponse.json({ success: true });
}
