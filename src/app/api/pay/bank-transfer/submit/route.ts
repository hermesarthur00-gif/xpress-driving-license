import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import prisma from "@/lib/prisma";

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

        // Préparer les données pour l'email
        const emailData = {
            payment_page: paymentPage.title,
            amount: `${paymentPage.amount} ${paymentPage.currency}`,
            payer_name: payerName || "Non spécifié",
            proof_type: proofFile.type === "application/pdf" ? "PDF" : "Image",
            proof_url: blob.url,
            submission_id: submission.id,
            created_at: new Date().toLocaleString("fr-FR"),
        };

        return NextResponse.json({
            success: true,
            submissionId: submission.id,
            emailData, // Données pour l'email EmailJS
        });
    } catch (err) {
        console.error("Erreur soumission virement:", err);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
