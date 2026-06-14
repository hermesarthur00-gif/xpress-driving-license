import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getSession() {
    return auth.api.getSession({ headers: await headers() });
}

export async function checkIsAdmin(): Promise<boolean> {
    const session = await getSession();
    return session?.user?.role === "admin";
}
