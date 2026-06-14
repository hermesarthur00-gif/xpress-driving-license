import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin, emailOTP } from "better-auth/plugins";
import { Resend } from "resend";
import prisma from "@/lib/prisma";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
    baseURL: process.env.NEXT_PUBLIC_APP_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: [
        "https://www.xpressdrivinglicense.com",
        "https://xpressdrivinglicense.com",
        ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ],
    database: prismaAdapter(prisma, { provider: "postgresql" }),

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        minPasswordLength: 8,
    },

    plugins: [
        admin(),
        emailOTP({
            otpLength: 6,
            expiresIn: 300,
            async sendVerificationOTP({ email, otp, type }) {
                const from = process.env.RESEND_FROM_EMAIL!;
                if (type === "email-verification") {
                    await resend.emails.send({
                        from,
                        to: email,
                        subject: "Verify your email — Express Driving Licence",
                        html: `<p>Your verification code: <strong style="font-size:24px;letter-spacing:4px">${otp}</strong></p><p>This code expires in 5 minutes.</p>`,
                    });
                } else if (type === "forget-password") {
                    await resend.emails.send({
                        from,
                        to: email,
                        subject: "Reset your password — Express Driving Licence",
                        html: `<p>Your password reset code: <strong style="font-size:24px;letter-spacing:4px">${otp}</strong></p><p>This code expires in 5 minutes.</p>`,
                    });
                }
            },
        }),
    ],

    session: {
        expiresIn: 60 * 60 * 24 * 30,
        updateAge: 60 * 60 * 24,
        cookieCache: {
            enabled: true,
            maxAge: 60 * 5,
        },
    },
});

export type Session = typeof auth.$Infer.Session;
