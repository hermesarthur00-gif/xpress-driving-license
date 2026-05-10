import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    try {
        if (!(await checkIsAdmin())) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { id } = await params;

        // Vérifier si la page existe
        const paymentPage = await prisma.paymentPage.findUnique({
            where: { id },
        });

        if (!paymentPage) {
            return NextResponse.json(
                { error: "Page de paiement introuvable" },
                { status: 404 },
            );
        }

        // Supprimer la page (cascade delete géré par le schéma Prisma)
        await prisma.paymentPage.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Erreur suppression page:", error);
        return NextResponse.json(
            { error: "Erreur lors de la suppression de la page" },
            { status: 500 },
        );
    }
}
