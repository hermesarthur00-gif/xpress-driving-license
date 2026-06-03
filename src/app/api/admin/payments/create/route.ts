import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";
import { z } from "zod";
import { Resend } from "resend";
import { render } from "@react-email/components";
import ApprovalEmail from "@/emails/approval-email";

const resend = new Resend(process.env.RESEND_API_KEY);

const createSchema = z.object({
    userId: z.string().min(1),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    title: z.string().min(1),
    description: z.string().min(1),
    amount: z.number().positive(),
    currency: z.string().length(3),
    note: z.string().optional(),
});

export async function POST(req: Request) {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: "Données invalides", details: parsed.error.issues }, { status: 400 });
    }

    const { userId, firstName, lastName, email, title, description, amount, currency, note } = parsed.data;

    const paymentPage = await prisma.paymentPage.create({
        data: {
            userId,
            title,
            description,
            amount,
            currency,
            standaloneStatus: "pending",
        },
    });

    const paymentUrl = `${process.env.NEXT_PUBLIC_APP_URL}/pay/${paymentPage.id}`;

    resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: email,
        subject: `💳 New payment request — ${title}`,
        html: await render(ApprovalEmail({
            firstName,
            lastName,
            category: title,
            amount,
            currency,
            paymentUrl,
            adminNote: note,
        })),
    }).catch(console.error);

    return NextResponse.json({ success: true, paymentPageId: paymentPage.id });
}
