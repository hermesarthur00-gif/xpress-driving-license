import { createAuthClient } from "better-auth/react";
import { adminClient, emailOTPClient } from "better-auth/client/plugins";

// Côté navigateur : même origine que la page (www ou non), pour éviter
// la redirection apex → www qui casse la requête preflight CORS.
const baseURL =
    typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_APP_URL;

export const authClient = createAuthClient({
    baseURL,
    plugins: [adminClient(), emailOTPClient()],
});

export const { signIn, signOut, signUp, useSession } = authClient;
