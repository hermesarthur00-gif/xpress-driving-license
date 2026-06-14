import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { checkIsAdmin } from "@/lib/user";
import { headers } from "next/headers";

export async function POST(req: Request) {
    try {
        if (!(await checkIsAdmin())) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const { email, password, name } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Email et mot de passe requis" }, { status: 400 });
        }

        if (password.length < 8) {
            return NextResponse.json(
                { error: "Le mot de passe doit contenir au moins 8 caractères" },
                { status: 400 }
            );
        }

        const { user, token } = await auth.api.signUpEmail({
            body: {
                name: name ?? email.split("@")[0],
                email,
                password,
            },
            headers: await headers(),
        });

        return NextResponse.json({ success: true, userId: user.id, email: user.email });
    } catch (error: any) {
        console.error("Erreur création utilisateur:", error);
        return NextResponse.json(
            { error: error.message || "Erreur lors de la création du compte" },
            { status: 400 }
        );
    }
}
