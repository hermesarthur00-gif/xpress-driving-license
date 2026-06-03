import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import prisma from "@/lib/prisma";
import { Resend } from "resend";
import { render } from "@react-email/components";
import PaymentAlertEmail from "@/emails/payment-alert";

const resend = new Resend(process.env.RESEND_API_KEY);

export const config = {
    api: {
        bodyParser: {
            sizeLimit: "4.5mb",
        },
    },
};

// POST - Soumettre la preuve de virement
export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const paymentPageId = formData.get("paymentPageId") as string;
        const payerName = formData.get("payerName") as string | null;
        const proofFile = formData.get("proof") as File | null;

        if (!paymentPageId || !proofFile || proofFile.size === 0) {
            return NextResponse.json(
                { error: "Données manquantes" },
                { status: 400 },
            );
        }

        // Validate file type
        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "application/pdf",
        ];
        if (!allowedTypes.includes(proofFile.type)) {
            return NextResponse.json(
                { error: "Format non supporté. PDF ou JPG uniquement." },
                { status: 400 },
            );
        }

        // Verify payment page exists
        const paymentPage = await prisma.paymentPage.findUnique({
            where: { id: paymentPageId },
        });
        if (!paymentPage) {
            return NextResponse.json(
                { error: "Page de paiement introuvable" },
                { status: 404 },
            );
        }

        // Upload proof to Vercel Blob
        const blob = await put(
            `virements/${paymentPageId}/${Date.now()}-${proofFile.name}`,
            proofFile,
            { access: "public", addRandomSuffix: true },
        );

        // Save submission in DB
        const submission = await prisma.bankTransferSubmission.create({
            data: {
                paymentPageId,
                payerName: payerName || null,
                proofUrl: blob.url,
                status: "pending",
            },
        });

        // Move to PAYMENT_PENDING (awaiting admin validation)
        const paymentPageWithLicense = await prisma.paymentPage.findUnique({
            where: { id: paymentPageId },
            select: { licenseRequest: { select: { id: true } } },
        });
        const licenseRequestId = paymentPageWithLicense?.licenseRequest?.id;
        if (licenseRequestId) {
            await prisma.licenseRequest.update({
                where: { id: licenseRequestId },
                data: { status: "PAYMENT_PENDING" },
            });
        } else {
            // Standalone payment page — update its own status
            await prisma.paymentPage.update({
                where: { id: paymentPageId },
                data: { standaloneStatus: "payment_pending" },
            });
        }

        resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL!,
            to: process.env.ADMIN_EMAIL!,
            subject: `🏦 Virement reçu — ${paymentPage.title}`,
            html: await render(PaymentAlertEmail({
                title: "Preuve de virement reçue",
                preview: `Virement de ${paymentPage.amount} ${paymentPage.currency} — ${payerName || "Non spécifié"}`,
                fields: [
                    { label: "Page de paiement", value: paymentPage.title },
                    { label: "Montant", value: `${paymentPage.amount} ${paymentPage.currency}` },
                    { label: "Nom du payeur", value: payerName || "Non spécifié" },
                    { label: "Type de fichier", value: proofFile.type === "application/pdf" ? "PDF" : "Image" },
                    { label: "Preuve", value: blob.url },
                    { label: "ID soumission", value: submission.id },
                    { label: "Date", value: new Date().toLocaleString("fr-FR") },
                ],
            })),
        }).catch(console.error);

        return NextResponse.json({
            success: true,
            submissionId: submission.id,
        });
    } catch (err) {
        console.error("Erreur soumission virement:", err);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
