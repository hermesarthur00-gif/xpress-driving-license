import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET - Récupérer les paramètres bancaires
export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const settings = await prisma.bankTransferSettings.findFirst();
    return NextResponse.json({ settings });
}

// PUT - Créer ou mettre à jour les paramètres bancaires
export async function PUT(req: Request) {
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    try {
        const { titulaire, iban, bic } = await req.json();

        if (!titulaire || !iban || !bic) {
            return NextResponse.json(
                { error: "Tous les champs sont requis" },
                { status: 400 },
            );
        }

        // Upsert: one global settings row
        const existing = await prisma.bankTransferSettings.findFirst();
        let settings;
        if (existing) {
            settings = await prisma.bankTransferSettings.update({
                where: { id: existing.id },
                data: { titulaire, iban, bic },
            });
        } else {
            settings = await prisma.bankTransferSettings.create({
                data: { titulaire, iban, bic },
            });
        }

        return NextResponse.json({ success: true, settings });
    } catch (err) {
        console.error("Erreur settings virement:", err);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
