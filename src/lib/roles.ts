import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export type Role = "admin" | "user";

export async function getRole(): Promise<Role | null> {
    const session = await auth.api.getSession({ headers: await headers() });
    return (session?.user?.role as Role) ?? null;
}

export async function checkIsAdmin(): Promise<boolean> {
    return (await getRole()) === "admin";
}
