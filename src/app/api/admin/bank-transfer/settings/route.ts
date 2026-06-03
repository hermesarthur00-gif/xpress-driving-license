import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

// GET - Récupérer tous les paramètres bancaires (toutes locales)
export async function GET() {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const settings = await prisma.bankTransferSettings.findMany({
        orderBy: { locale: "asc" },
    });

    return NextResponse.json({ settings });
}
