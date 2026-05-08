import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import SignInPage from "./sign-in/[[...sign-in]]/page";

export default async function Home() {
    const { userId } = await auth();

    // Si l'utilisateur est connecté, rediriger vers /admin
    if (userId) {
        redirect("/admin");
    }

    // Sinon, afficher la page de connexion
    return <SignInPage />;
}
