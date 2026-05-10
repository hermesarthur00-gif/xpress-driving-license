import { auth, currentUser } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

export async function getOrCreateUser() {
    const { userId } = await auth();
    if (!userId) return null;

    let user = await prisma.user.findUnique({ where: { clerkId: userId } });

    if (!user) {
        const clerkUser = await currentUser();
        if (!clerkUser) return null;

        const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";
        user = await prisma.user.create({
            data: { clerkId: userId, email, role: "USER" },
        });
    }

    return user;
}

export async function checkIsAdmin(): Promise<boolean> {
    const user = await getOrCreateUser();
    return user?.role === "ADMIN";
}