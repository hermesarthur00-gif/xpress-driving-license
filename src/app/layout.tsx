import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
});

const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-space-mono",
});

export const metadata: Metadata = {
    title: "Mollie - Paiement en ligne",
    description: "Des paiements simples et rapide en ligne",
    openGraph: {
        title: "Mollie - Paiement en ligne",
        description: "Des paiements simples et rapide en ligne",
        images: ["/og-img.jpeg"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Mollie - Paiement en ligne",
        description: "Des paiements simples et rapide en ligne",
        images: ["/og-img.jpeg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" suppressHydrationWarning>
                <body
                    className={`${spaceGrotesk.variable} ${spaceMono.variable} font-sans antialiased`}
                >
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="dark"
                        enableSystem
                        disableTransitionOnChange
                    >
                        {children}
                    </ThemeProvider>
                    <Toaster />
                </body>
            </html>
        </ClerkProvider>
    );
}
