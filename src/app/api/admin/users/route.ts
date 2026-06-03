import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { checkIsAdmin } from "@/lib/user";

// Returns distinct users from LicenseRequests (most recent record per userId)
export async function GET() {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const requests = await prisma.licenseRequest.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            userId: true,
            firstName: true,
            lastName: true,
            email: true,
        },
    });

    // Deduplicate by userId (keep first = most recent)
    const seen = new Set<string>();
    const users = requests.filter((r) => {
        if (seen.has(r.userId)) return false;
        seen.add(r.userId);
        return true;
    });

    return NextResponse.json({ users });
}
