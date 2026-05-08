import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import prisma from "@/lib/prisma";
import { z } from "zod";

// Schéma de validation
const paymentPageSchema = z.object({
    title: z.string().min(1, "Le titre est requis").max(200),
    amount: z.number().positive("Le montant doit être positif").max(999999.99),
    currency: z.enum(["EUR", "USD", "GBP"]),
    description: z.string().min(1, "La description est requise"),
});

export const config = {
    api: {
        bodyParser: {
            sizeLimit: "4.5mb",
        },
    },
};

// POST - Créer une page de paiement
export async function POST(req: Request) {
    try {
        // Vérifier l'authentification
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json(
                { error: "Non autorisé" },
                { status: 401 },
            );
        }

        const formData = await req.formData();

        // Extraire les données
        const title = formData.get("title") as string;
        const amount = parseFloat(formData.get("amount") as string);
        const currency = formData.get("currency") as string;
        const description = formData.get("description") as string;
        const logoFile = formData.get("logo") as File | null;

        // Valider les données
        const validatedData = paymentPageSchema.parse({
            title,
            amount,
            currency,
            description,
        });

        // Upload du logo si fourni
        let logoUrl: string | null = null;
        if (logoFile && logoFile instanceof File && logoFile.size > 0) {
            const blob = await put(logoFile.name, logoFile, {
                access: "public",
                addRandomSuffix: true,
            });
            logoUrl = blob.url;
        }

        // Upload des images additionnelles (max 4)
        const additionalImagesUrls: string[] = [];
        const additionalImagesFiles = formData.getAll(
            "additionalImages",
        ) as File[];

        for (const file of additionalImagesFiles) {
            if (
                file &&
                file instanceof File &&
                file.size > 0 &&
                additionalImagesUrls.length < 4
            ) {
                const blob = await put(file.name, file, {
                    access: "public",
                    addRandomSuffix: true,
                });
                additionalImagesUrls.push(blob.url);
            }
        }

        // Créer la page de paiement
        const paymentPage = await prisma.paymentPage.create({
            data: {
                title: validatedData.title,
                amount: validatedData.amount,
                currency: validatedData.currency,
                description: validatedData.description,
                logoUrl,
                additionalImages: additionalImagesUrls,
            },
        });

        return NextResponse.json({
            success: true,
            paymentPage,
            paymentUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/pay/${paymentPage.id}`,
        });
    } catch (error: any) {
        console.error("Erreur création page de paiement:", error);

        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: error.issues[0].message },
                { status: 400 },
            );
        }

        return NextResponse.json(
            { error: "Erreur lors de la création de la page de paiement" },
            { status: 500 },
        );
    }
}

// GET - Lister les pages de paiement
export async function GET(req: Request) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json(
                { error: "Non autorisé" },
                { status: 401 },
            );
        }

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "10");
        const skip = (page - 1) * limit;

        const [paymentPages, total] = await Promise.all([
            prisma.paymentPage.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
                include: {
                    _count: {
                        select: { payments: true },
                    },
                },
            }),
            prisma.paymentPage.count(),
        ]);

        return NextResponse.json({
            paymentPages,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Erreur récupération pages:", error);
        return NextResponse.json(
            { error: "Erreur lors de la récupération des pages" },
            { status: 500 },
        );
    }
}
