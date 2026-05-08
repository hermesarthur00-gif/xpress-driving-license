import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        // Vérifier que l'utilisateur est authentifié (admin)
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: "Non autorisé" },
                { status: 401 },
            );
        }

        // Récupérer les données du formulaire
        const { email, password } = await req.json();

        // Validation basique
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email et mot de passe requis" },
                { status: 400 },
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                {
                    error: "Le mot de passe doit contenir au moins 8 caractères",
                },
                { status: 400 },
            );
        }

        // Créer l'utilisateur via l'API Clerk
        const client = await clerkClient();
        const user = await client.users.createUser({
            emailAddress: [email],
            password,
            skipPasswordChecks: false,
            skipPasswordRequirement: false,
        });

        return NextResponse.json({
            success: true,
            userId: user.id,
            email: user.emailAddresses[0]?.emailAddress,
        });
    } catch (error: any) {
        console.error("Erreur création utilisateur:", error);

        // Gérer les erreurs spécifiques de Clerk
        if (error.errors && error.errors.length > 0) {
            const clerkError = error.errors[0];
            return NextResponse.json(
                {
                    error:
                        clerkError.message ||
                        "Erreur lors de la création du compte",
                },
                { status: 400 },
            );
        }

        return NextResponse.json(
            { error: "Erreur lors de la création du compte" },
            { status: 500 },
        );
    }
}
