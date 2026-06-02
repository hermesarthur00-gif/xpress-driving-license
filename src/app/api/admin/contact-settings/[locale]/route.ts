import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

type Params = { params: Promise<{ locale: string }> };

export async function GET(_req: Request, { params }: Params) {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { locale } = await params;
    const settings = await prisma.contactSettings.findUnique({
        where: { locale },
    });

    return NextResponse.json({ settings });
}

export async function PUT(req: Request, { params }: Params) {
    if (!(await checkIsAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { locale } = await params;
    const { whatsapp, email, tiktok, facebook, instagram } = await req.json();

    const settings = await prisma.contactSettings.upsert({
        where: { locale },
        update: {
            whatsapp: whatsapp || null,
            email: email || "contact@xpressdrivinglicense.com",
            tiktok: tiktok || null,
            facebook: facebook || null,
            instagram: instagram || null,
        },
        create: {
            locale,
            whatsapp: whatsapp || null,
            email: email || "contact@xpressdrivinglicense.com",
            tiktok: tiktok || null,
            facebook: facebook || null,
            instagram: instagram || null,
        },
    });

    return NextResponse.json({ success: true, settings });
}
