import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

type Params = { params: Promise<{ locale: string }> };

export async function GET(_req: Request, { params }: Params) {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { locale } = await params;
    const settings = await prisma.bankTransferSettings.findUnique({
        where: { locale },
    });

    return NextResponse.json({ settings });
}

export async function PUT(req: Request, { params }: Params) {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { locale } = await params;
    const { titulaire, iban, bic } = await req.json();

    if (!titulaire || !iban || !bic) {
        return NextResponse.json(
            { error: "Tous les champs sont requis" },
            { status: 400 },
        );
    }

    const settings = await prisma.bankTransferSettings.upsert({
        where: { locale },
        update: { titulaire, iban, bic },
        create: { locale, titulaire, iban, bic },
    });

    return NextResponse.json({ success: true, settings });
}
