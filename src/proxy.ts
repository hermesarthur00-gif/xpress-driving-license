import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Routes qui nécessitent une authentification
const isProtectedRoute = createRouteMatcher(["/admin(.*)", "/sign-up(.*)"]);

// Routes d'authentification publiques (seulement sign-in)
const isPublicAuthRoute = createRouteMatcher(["/sign-in(.*)"]);

export default clerkMiddleware(async (auth, req) => {
    const { userId } = await auth();

    // Si l'utilisateur est connecté et essaie d'accéder à sign-in
    if (userId && isPublicAuthRoute(req)) {
        return NextResponse.redirect(new URL("/admin", req.url));
    }

    // Si la route est protégée et l'utilisateur n'est pas connecté
    if (!userId && isProtectedRoute(req)) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
