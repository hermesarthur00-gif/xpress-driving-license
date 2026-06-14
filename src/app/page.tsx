import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AdminSignInPage from "./sign-in/[[...sign-in]]/page";

export default async function Home() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (session?.user?.role === "admin") {
        redirect("/admin");
    }

    return <AdminSignInPage />;
}
