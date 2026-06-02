import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: Promise<{ locale: string }> };

export async function GET(_req: Request, { params }: Params) {
    const { locale } = await params;

    const settings = await prisma.contactSettings.findUnique({
        where: { locale },
        select: {
            whatsapp: true,
            email: true,
            tiktok: true,
            facebook: true,
            instagram: true,
        },
    });

    return NextResponse.json({
        settings: settings ?? {
            whatsapp: null,
            email: "contact@xpressdrivinglicense.com",
            tiktok: null,
            facebook: null,
            instagram: null,
        },
    });
}
