import { setRequestLocale } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Shield, Eye, Lock, Trash2, Mail, Database, Globe, Cookie } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata() {
    return { title: "Privacy Policy — Express Driving Licence" };
}

export default async function PrivacyPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />
            <main className="flex-1 py-20 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Hero */}
                    <div className="mb-12 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                <Shield className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">Legal</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">Privacy Policy</h1>
                        <p className="text-xdl-text/50 text-sm">Last updated: May 2026</p>
                    </div>

                    <div className="prose prose-invert max-w-none space-y-10 text-xdl-text/70 text-sm leading-relaxed">

                        <Section icon={Eye} title="1. Who We Are">
                            <p>
                                Express Driving Licence (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates the website{" "}
                                <span className="text-xdl-cyan">xpressdrivinglicense.com</span> and provides driving licence application
                                services across Europe. We act as the data controller for all personal data collected through our platform.
                            </p>
                            <p>For any privacy-related enquiries, contact us at: <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">contact@xpressdrivinglicense.com</a></p>
                        </Section>

                        <Section icon={Database} title="2. Data We Collect">
                            <p>We collect the following categories of personal data when you use our services:</p>
                            <ul className="space-y-2 mt-3 list-none pl-0">
                                {[
                                    { label: "Identity data", value: "First name, last name, date of birth, nationality" },
                                    { label: "Contact data", value: "Email address, phone number, postal address" },
                                    { label: "Identity documents", value: "Photos of your national ID card or passport, passport-sized photo, signature photo" },
                                    { label: "Licence data", value: "Desired licence category, existing licence information" },
                                    { label: "Payment data", value: "Card details (processed securely via our payment providers), bank transfer information" },
                                    { label: "Technical data", value: "IP address, browser type, device information, cookies" },
                                    { label: "Usage data", value: "Pages visited, application progress, timestamps" },
                                ].map(({ label, value }) => (
                                    <li key={label} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span><span className="text-xdl-text font-medium">{label}:</span> {value}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={Lock} title="3. How We Use Your Data">
                            <p>We process your personal data for the following purposes and on the following legal bases:</p>
                            <div className="mt-4 space-y-3">
                                {[
                                    {
                                        purpose: "Providing our service",
                                        basis: "Performance of contract",
                                        detail: "Processing your licence application, verifying your documents, and communicating with the relevant national licensing authority on your behalf.",
                                    },
                                    {
                                        purpose: "Processing payments",
                                        basis: "Performance of contract",
                                        detail: "Handling your payment securely once your application is approved.",
                                    },
                                    {
                                        purpose: "Communicating with you",
                                        basis: "Legitimate interest / contract",
                                        detail: "Sending status updates, notifications, and responding to your enquiries.",
                                    },
                                    {
                                        purpose: "Legal compliance",
                                        basis: "Legal obligation",
                                        detail: "Complying with applicable laws, regulations, and responding to lawful requests from authorities.",
                                    },
                                    {
                                        purpose: "Improving our platform",
                                        basis: "Legitimate interest",
                                        detail: "Analysing usage patterns to enhance the user experience and service quality.",
                                    },
                                ].map(({ purpose, basis, detail }) => (
                                    <div key={purpose} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xdl-text font-medium">{purpose}</span>
                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-xdl-cyan/10 text-xdl-cyan border border-xdl-cyan/20">{basis}</span>
                                        </div>
                                        <p className="text-xdl-text/50 text-xs">{detail}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={Globe} title="4. Who We Share Your Data With">
                            <p>We do not sell your personal data. We may share it with the following third parties solely to deliver our services:</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "National licensing authority (e.g. DVLA, ANTS, KBA, DGT…) — for official licence processing",
                                    "Payment processors — for secure card and bank transfer processing",
                                    "Document storage providers — Vercel Blob, for encrypted document hosting",
                                    "Email providers — for sending transactional notifications",
                                    "Authentication providers — Clerk, for secure account management",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">All third parties are contractually bound to protect your data in compliance with the GDPR.</p>
                        </Section>

                        <Section icon={Database} title="5. Data Retention">
                            <p>We retain your personal data for as long as necessary to provide our services and comply with our legal obligations:</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    { type: "Application data", period: "5 years from the date of your application" },
                                    { type: "Identity documents", period: "Deleted within 30 days of application completion" },
                                    { type: "Payment data", period: "As required by financial regulations (typically 7 years)" },
                                    { type: "Account data", period: "Until you request account deletion" },
                                    { type: "Technical logs", period: "12 months" },
                                ].map(({ type, period }) => (
                                    <li key={type} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span><span className="text-xdl-text font-medium">{type}:</span> {period}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={Shield} title="6. Your Rights (GDPR)">
                            <p>Under the General Data Protection Regulation (GDPR), you have the following rights regarding your personal data:</p>
                            <div className="mt-4 grid sm:grid-cols-2 gap-3">
                                {[
                                    { right: "Right of Access", desc: "Request a copy of the data we hold about you." },
                                    { right: "Right to Rectification", desc: "Request correction of inaccurate or incomplete data." },
                                    { right: "Right to Erasure", desc: "Request deletion of your data (subject to legal obligations)." },
                                    { right: "Right to Portability", desc: "Receive your data in a structured, machine-readable format." },
                                    { right: "Right to Restriction", desc: "Request we limit how we use your data in certain circumstances." },
                                    { right: "Right to Object", desc: "Object to processing based on legitimate interest." },
                                ].map(({ right, desc }) => (
                                    <div key={right} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{right}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{desc}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-4">
                                To exercise any of these rights, contact us at{" "}
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                    contact@xpressdrivinglicense.com
                                </a>. We will respond within 30 days. You also have the right to lodge a complaint with your national data protection authority.
                            </p>
                        </Section>

                        <Section icon={Cookie} title="7. Cookies">
                            <p>We use the following types of cookies on our website:</p>
                            <div className="mt-4 space-y-3">
                                {[
                                    { type: "Strictly Necessary", desc: "Essential for the website to function. Cannot be disabled. Includes authentication and session cookies." },
                                    { type: "Functional", desc: "Remember your preferences (language, locale) to personalise your experience." },
                                    { type: "Analytics", desc: "Help us understand how visitors use our site so we can improve it. Data is anonymised." },
                                ].map(({ type, desc }) => (
                                    <div key={type} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{type}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={Lock} title="8. Security">
                            <p>
                                We implement industry-standard security measures to protect your personal data, including AES-256 encryption
                                for stored documents, TLS encryption for data in transit, strict access controls, and regular security audits.
                                However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                            </p>
                        </Section>

                        <Section icon={Globe} title="9. International Transfers">
                            <p>
                                Some of our service providers may process data outside the European Economic Area (EEA). Where this occurs,
                                we ensure appropriate safeguards are in place, such as Standard Contractual Clauses approved by the European
                                Commission, to protect your data.
                            </p>
                        </Section>

                        <Section icon={Mail} title="10. Contact & Updates">
                            <p>
                                We may update this Privacy Policy from time to time. We will notify you of significant changes by email
                                or by a prominent notice on our website. The date at the top of this page indicates when it was last revised.
                            </p>
                            <p className="mt-3">
                                For any questions or concerns about this policy, please contact:{" "}
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                    contact@xpressdrivinglicense.com
                                </a>
                            </p>
                        </Section>
                    </div>
                </div>
            </main>
            <LandingFooter />
        </div>
    );
}

function Section({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-xdl-cyan/10">
                <Icon className="w-4 h-4 text-xdl-cyan/60 shrink-0" />
                <h2 className="text-base font-semibold text-xdl-text">{title}</h2>
            </div>
            <div className="space-y-3">{children}</div>
        </section>
    );
}
