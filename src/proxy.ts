import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";

const intlMiddleware = createIntlMiddleware(routing);

// Routes admin protégées (Clerk requis)
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

// Routes dashboard utilisateur protégées
const isUserDashboardRoute = createRouteMatcher(["/:locale/dashboard(.*)"]);

// Routes qui bypassent complètement l'i18n
const skipI18nRoute = createRouteMatcher([
    "/pay(.*)",
    "/api(.*)",
    "/admin(.*)",
    "/sign-in(.*)",
    "/sign-up(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
    const { userId, sessionClaims } = await auth();

    // Bypass i18n pour pay, api, admin, sign-in, sign-up
    if (skipI18nRoute(req)) {
        if (isAdminRoute(req)) {
            const isAdmin = sessionClaims?.publicMetadata?.role === "admin";
            if (!userId || !isAdmin) {
                return NextResponse.redirect(new URL("/", req.url));
            }
        }
        return NextResponse.next();
    }

    // Protéger le dashboard utilisateur
    if (isUserDashboardRoute(req) && !userId) {
        const locale = req.nextUrl.pathname.split("/")[1] || routing.defaultLocale;
        return NextResponse.redirect(new URL(`/${locale}/sign-in`, req.url));
    }

    // Appliquer le routing i18n sur toutes les autres routes
    return intlMiddleware(req);
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
