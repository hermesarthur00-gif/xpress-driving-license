import { auth } from "@clerk/nextjs/server";

export type Role = "admin" | "user";

export async function getRole(): Promise<Role | null> {
    const { sessionClaims } = await auth();
    return (sessionClaims?.publicMetadata?.role as Role) ?? null;
}

export async function checkIsAdmin(): Promise<boolean> {
    return (await getRole()) === "admin";
}
