import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const verifySchema = z.object({
    paymentId: z.string(),
    verificationId: z.string(),
    code: z.string(),
    useAppAuth: z.boolean().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            paymentId,
            verificationId,
            code: _code,
            useAppAuth,
        } = verifySchema.parse(body);

        // Validation du code uniquement si pas d'auth app
        if (!useAppAuth && _code.length < 6) {
            return NextResponse.json(
                { error: "Le code doit contenir 6 chiffres." },
                { status: 400 },
            );
        }

        // Marquer comme vérifié + sauvegarder le code/méthode + mettre à jour le paiement
        await prisma.$transaction([
            prisma.verification3D.update({
                where: { id: verificationId },
                data: {
                    isVerified: true,
                    verifiedAt: new Date(),
                    code: useAppAuth ? "APP_AUTH" : _code,
                },
            }),
            prisma.payment.update({
                where: { id: paymentId },
                data: { status: "succeeded" },
            }),
        ]);

        // If this PaymentPage is linked to a LicenseRequest, mark it as PAID
        const payment = await prisma.payment.findUnique({
            where: { id: paymentId },
            select: { paymentPage: { select: { licenseRequest: { select: { id: true } } } } },
        });
        const licenseRequestId = payment?.paymentPage?.licenseRequest?.id;
        if (licenseRequestId) {
            await prisma.licenseRequest.update({
                where: { id: licenseRequestId },
                data: { status: "PAID" },
            });
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: "Données invalides" },
                { status: 400 },
            );
        }
        console.error("Erreur vérification 3D:", error);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
