import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";

import LandingHeader from "@/components/landing/landing-header";
import LandingHero from "@/components/landing/landing-hero";
import LandingHowItWorks from "@/components/landing/landing-how-it-works";
import LandingFeatures from "@/components/landing/landing-features";
import LandingStats from "@/components/landing/landing-stats";
import LandingTestimonials from "@/components/landing/landing-testimonials";
import LandingFAQ from "@/components/landing/landing-faq";
import LandingCTA from "@/components/landing/landing-cta";
import LandingFooter from "@/components/landing/landing-footer";

type Props = {
    params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LandingPage({ params }: Props) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
        notFound();
    }

    setRequestLocale(locale);

    return (
        <div className="bg-[#0a0e27] min-h-screen">
            <LandingHeader />
            <main>
                <LandingHero />
                <LandingHowItWorks />
                <LandingFeatures />
                <LandingStats />
                <LandingTestimonials />
                <LandingFAQ />
                <LandingCTA />
            </main>
            <LandingFooter />
        </div>
    );
}
