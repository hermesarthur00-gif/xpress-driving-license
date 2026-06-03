import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/components";
import prisma from "@/lib/prisma";
import ApprovalEmail from "@/emails/approval-email";
import RejectionEmail from "@/emails/rejection-email";
import { checkIsAdmin } from "@/lib/user";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.discriminatedUnion("action", [
    z.object({
        action:   z.literal("approve"),
        amount:   z.number().positive(),
        currency: z.string().length(3),
        note:     z.string().optional(),
    }),
    z.object({
        action: z.literal("reject"),
        note:   z.string().min(1),
    }),
]);

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { userId } = await auth();
    if (!userId || !(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: "Invalid data", details: parsed.error.flatten() }, { status: 400 });
    }

    const request = await prisma.licenseRequest.findUnique({ where: { id } });
    if (!request) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (request.status === "APPROVED" || request.status === "REJECTED") {
        return NextResponse.json({ error: "Already reviewed" }, { status: 409 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const data   = parsed.data;

    if (data.action === "approve") {
        const paymentPage = await prisma.paymentPage.create({
            data: {
                title:       `Driving Licence · ${request.category} · ${request.firstName} ${request.lastName}`,
                description: `Application by ${request.firstName} ${request.lastName} — category ${request.category} — ref ${id.slice(-8).toUpperCase()}`,
                amount:      data.amount,
                currency:    data.currency,
            },
        });

        await prisma.licenseRequest.update({
            where: { id },
            data: {
                status:       "APPROVED",
                paymentPageId: paymentPage.id,
                reviewedAt:   new Date(),
                reviewedBy:   userId,
                adminNote:    data.note,
            },
        });

        const paymentUrl = `${appUrl}/${request.locale}/pay/${paymentPage.id}`;

        resend.emails.send({
            from:    process.env.RESEND_FROM_EMAIL!,
            to:      request.email,
            subject: "Your application is approved — Express Driving Licence",
            html: await render(ApprovalEmail({
                firstName:  request.firstName,
                lastName:   request.lastName,
                category:   request.category,
                amount:     data.amount,
                currency:   data.currency,
                paymentUrl,
                adminNote:  data.note,
            })),
        }).catch(console.error);

        return NextResponse.json({ status: "APPROVED", paymentPageId: paymentPage.id });
    }

    // reject
    await prisma.licenseRequest.update({
        where: { id },
        data: {
            status:     "REJECTED",
            reviewedAt: new Date(),
            reviewedBy: userId,
            adminNote:  data.note,
        },
    });

    resend.emails.send({
        from:    process.env.RESEND_FROM_EMAIL!,
        to:      request.email,
        subject: "Update on your application — Express Driving Licence",
        html: await render(RejectionEmail({
            firstName: request.firstName,
            lastName:  request.lastName,
            category:  request.category,
            adminNote: data.note,
        })),
    }).catch(console.error);

    return NextResponse.json({ status: "REJECTED" });
}
