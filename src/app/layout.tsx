import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import Script from "next/script";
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
    title: {
        default: "Express Driving Licence",
        template: "%s · Express Driving Licence",
    },
    description:
        "Apply for your driving licence online — secure, official, and recognised across Europe.",
    keywords: [
        "driving licence",
        "permis de conduire",
        "UECATIS",
        "driving license application",
        "express licence",
    ],
    authors: [{ name: "Express Driving Licence" }],
    metadataBase: new URL(
        process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    ),
    openGraph: {
        type: "website",
        siteName: "Express Driving Licence",
        title: "Express Driving Licence — Apply Online in Minutes",
        description:
            "Apply for your driving licence online — secure, official, and recognised across Europe.",
        images: ["/about1.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Express Driving Licence — Apply Online in Minutes",
        description:
            "Apply for your driving licence online — secure, official, and recognised across your country.",
        images: ["/about1.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html className="scroll-smooth" suppressHydrationWarning>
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
                    <Script src="//code.tidio.co/66la84ofcmufy2tdm27kmk3jnaqlpgmm.js" strategy="afterInteractive" />
                </body>
            </html>
        </ClerkProvider>
    );
}
