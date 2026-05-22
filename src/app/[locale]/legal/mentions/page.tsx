import { setRequestLocale } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Building2, Globe, Server, Mail, Phone } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata() {
    return { title: "Legal Mentions — Express Driving Licence" };
}

export default async function MentionsPage({ params }: Props) {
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
                                <Building2 className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">Legal</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">Legal Mentions</h1>
                        <p className="text-xdl-text/50 text-sm">Mandatory information as required by applicable law.</p>
                    </div>

                    <div className="space-y-8 text-xdl-text/70 text-sm leading-relaxed">

                        <Card icon={Building2} title="Publisher">
                            <Row label="Company name" value="Express Driving Licence" />
                            <Row label="Legal form" value="Private Limited Company" />
                            <Row label="Registered address" value="United Kingdom" />
                            <Row label="Email" value="contact@xpressdrivinglicense.com" link="mailto:contact@xpressdrivinglicense.com" />
                            <Row label="Website" value="xpressdrivinglicense.com" />
                        </Card>

                        <Card icon={Globe} title="Publication Director">
                            <p className="text-xdl-text/60">
                                The publication director is the legal representative of Express Driving Licence.
                                For any enquiries, please contact:{" "}
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                    contact@xpressdrivinglicense.com
                                </a>
                            </p>
                        </Card>

                        <Card icon={Server} title="Hosting">
                            <Row label="Hosting provider" value="Vercel Inc." />
                            <Row label="Address" value="440 N Barranca Ave #4133, Covina, CA 91723, USA" />
                            <Row label="Website" value="vercel.com" />
                            <p className="text-xdl-text/50 text-xs mt-2">
                                The website and all associated data are hosted on Vercel&apos;s infrastructure, compliant with GDPR data residency requirements.
                            </p>
                        </Card>

                        <Card icon={Mail} title="Contact">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Mail className="w-4 h-4 text-xdl-cyan/60 shrink-0" />
                                    <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                        contact@xpressdrivinglicense.com
                                    </a>
                                </div>
                            </div>
                            <p className="text-xdl-text/50 text-xs mt-3">
                                We aim to respond to all enquiries within 3 business days.
                            </p>
                        </Card>

                        <Card icon={Globe} title="Intellectual Property">
                            <p>
                                All content on this website — including but not limited to text, graphics, logos, icons, images,
                                and software — is the exclusive property of Express Driving Licence and is protected by applicable
                                intellectual property laws.
                            </p>
                            <p className="mt-3">
                                Unauthorised reproduction, distribution, or use of any content from this website is strictly prohibited
                                without prior written consent from Express Driving Licence.
                            </p>
                        </Card>

                        <Card icon={Globe} title="Applicable Law & Jurisdiction">
                            <p>
                                This website and its content are governed by the laws of England and Wales. Any dispute relating to
                                the use of this website shall be submitted to the exclusive jurisdiction of the courts of England
                                and Wales, unless otherwise required by consumer protection laws applicable in your country of residence.
                            </p>
                        </Card>

                        <Card icon={Phone} title="Mediation & Dispute Resolution">
                            <p>
                                In the event of a dispute, you may contact us directly at{" "}
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                    contact@xpressdrivinglicense.com
                                </a>{" "}
                                to seek an amicable resolution.
                            </p>
                            <p className="mt-3">
                                As a consumer residing in the European Union, you may also use the EU Online Dispute Resolution
                                platform:{" "}
                                <span className="text-xdl-cyan">ec.europa.eu/odr</span>
                            </p>
                        </Card>

                    </div>
                </div>
            </main>
            <LandingFooter />
        </div>
    );
}

function Card({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
    return (
        <section className="rounded-2xl border border-xdl-cyan/10 bg-xdl-card/30 p-6 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-xdl-cyan/10">
                <Icon className="w-4 h-4 text-xdl-cyan/60 shrink-0" />
                <h2 className="text-base font-semibold text-xdl-text">{title}</h2>
            </div>
            <div className="space-y-3">{children}</div>
        </section>
    );
}

function Row({ label, value, link }: { label: string; value: string; link?: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:gap-4">
            <span className="text-xdl-text/40 text-xs w-36 shrink-0 pt-0.5">{label}</span>
            {link ? (
                <a href={link} className="text-xdl-cyan hover:underline text-sm">{value}</a>
            ) : (
                <span className="text-xdl-text/80 text-sm">{value}</span>
            )}
        </div>
    );
}
