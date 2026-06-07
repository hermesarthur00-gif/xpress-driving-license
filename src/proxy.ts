import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";

const intlMiddleware = createIntlMiddleware(routing);

// Routes admin protégées (Clerk requis)
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

// Routes dashboard utilisateur protégées
const isUserDashboardRoute = createRouteMatcher(["/:locale/dashboard(.*)"]);

// Route sign-up localisée (ex: /fr/sign-up, /en/sign-up)
const isLocalizedSignUpRoute = createRouteMatcher(["/:locale/sign-up"]);

// Routes qui bypassent complètement l'i18n
const skipI18nRoute = createRouteMatcher([
    "/api(.*)",
    "/admin(.*)",
    "/sign-in(.*)",
    "/sign-up(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
    const { userId } = await auth();

    // Bypass i18n pour pay, api, admin, sign-in, sign-up
    if (skipI18nRoute(req)) {
        if (isAdminRoute(req) && !userId) {
            return NextResponse.redirect(new URL("/", req.url));
        }
        return NextResponse.next();
    }

    // Protéger le dashboard utilisateur
    if (isUserDashboardRoute(req) && !userId) {
        const locale = req.nextUrl.pathname.split("/")[1] || routing.defaultLocale;
        return NextResponse.redirect(new URL(`/${locale}/sign-in`, req.url));
    }

    // Gate : l'utilisateur doit passer par pre-register avant de créer un compte
    if (isLocalizedSignUpRoute(req) && !userId) {
        const preRegistered = req.cookies.get("xdl_pre_registered");
        if (!preRegistered) {
            const locale = req.nextUrl.pathname.split("/")[1] || routing.defaultLocale;
            return NextResponse.redirect(new URL(`/${locale}/pre-register`, req.url));
        }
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
