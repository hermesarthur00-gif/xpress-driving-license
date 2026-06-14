import { NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { getSessionCookie } from "better-auth/cookies";

const intlMiddleware = createIntlMiddleware(routing);

function createMatcher(patterns: RegExp[]) {
    return (req: NextRequest) => patterns.some((r) => r.test(req.nextUrl.pathname));
}

const isAdminRoute         = createMatcher([/^\/admin(.*)/]);
const isUserDashboardRoute = createMatcher([/^\/\w{2}\/dashboard(.*)/]);
const isLocalizedSignUpRoute = createMatcher([/^\/\w{2}\/sign-up$/]);
const skipI18nRoute        = createMatcher([
    /^\/api(.*)/,
    /^\/admin(.*)/,
    /^\/sign-in(.*)/,
    /^\/sign-up(.*)/,
    /^\/reset-password(.*)/,
]);

export default function middleware(req: NextRequest) {
    const sessionCookie = getSessionCookie(req);
    const isLoggedIn = !!sessionCookie;
    const { pathname } = req.nextUrl;

    if (skipI18nRoute(req)) {
        if (isAdminRoute(req) && !isLoggedIn) {
            return NextResponse.redirect(new URL("/", req.url));
        }
        return NextResponse.next();
    }

    if (isUserDashboardRoute(req) && !isLoggedIn) {
        const locale = pathname.split("/")[1] || routing.defaultLocale;
        return NextResponse.redirect(new URL(`/${locale}/sign-in`, req.url));
    }

    if (isLocalizedSignUpRoute(req) && !isLoggedIn) {
        const preRegistered = req.cookies.get("xdl_pre_registered");
        if (!preRegistered) {
            const locale = pathname.split("/")[1] || routing.defaultLocale;
            return NextResponse.redirect(new URL(`/${locale}/pre-register`, req.url));
        }
    }

    return intlMiddleware(req);
}

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        "/(api|trpc)(.*)",
    ],
};
