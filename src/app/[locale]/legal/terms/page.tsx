import { setRequestLocale } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { FileText, CreditCard, AlertTriangle, CheckCircle, Scale, RefreshCw, Ban, HelpCircle } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata() {
    return { title: "Terms of Service — Express Driving Licence" };
}

export default async function TermsPage({ params }: Props) {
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
                                <FileText className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">Legal</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">Terms of Service</h1>
                        <p className="text-xdl-text/50 text-sm">Last updated: May 2026 — Please read these terms carefully before using our services.</p>
                    </div>

                    <div className="space-y-10 text-xdl-text/70 text-sm leading-relaxed">

                        <Section icon={CheckCircle} title="1. Acceptance of Terms">
                            <p>
                                By accessing or using the Express Driving Licence platform (&ldquo;Service&rdquo;), you agree to be bound
                                by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, you may not use our Service.
                            </p>
                            <p>
                                These Terms constitute a legally binding agreement between you and Express Driving Licence. We reserve the
                                right to modify these Terms at any time. Continued use of the Service after changes constitutes acceptance
                                of the updated Terms.
                            </p>
                        </Section>

                        <Section icon={FileText} title="2. Description of Service">
                            <p>
                                Express Driving Licence provides an online platform to assist individuals in applying for officially
                                certified driving licences across Europe. Our services include:
                            </p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "Processing driving licence applications on your behalf",
                                    "Verifying submitted identity documents",
                                    "Liaising with the relevant national licensing authority for official licence processing",
                                    "Delivering licences to addresses across 28 European countries",
                                    "Providing application status updates and customer support",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 mt-4">
                                <p className="text-yellow-400/80 text-xs">
                                    <strong className="text-yellow-400">Important:</strong> We act as a processing and facilitation
                                    service. Final approval of any driving licence application rests solely with the relevant national licensing authority. We do not
                                    guarantee approval of any application.
                                </p>
                            </div>
                        </Section>

                        <Section icon={CheckCircle} title="3. Eligibility">
                            <p>To use our Service, you must:</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "Be at least 17 years of age (or the minimum legal driving age in your country)",
                                    "Be a resident of one of the 28 European countries we serve",
                                    "Provide accurate, complete, and truthful information in your application",
                                    "Hold a valid email address and be reachable by phone",
                                    "Not have a pending application for the same licence category",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={FileText} title="4. Application Process & Documents">
                            <p>When submitting an application, you agree to:</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "Provide a clear 4×4 passport-style identity photograph with a white background",
                                    "Submit a legible photo of your valid national identity document (ID card or passport)",
                                    "Provide a clear photo of your handwritten signature on white paper",
                                    "Ensure all submitted documents are authentic and unaltered",
                                    "Accept that submitting fraudulent documents is a criminal offence",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">
                                Our team will review your documents and notify you of the outcome via email. If additional information
                                is required, we will contact you before proceeding.
                            </p>
                        </Section>

                        <Section icon={CreditCard} title="5. Fees & Payment">
                            <p>
                                Our service fee is displayed during the application review process. Payment is only required{" "}
                                <strong className="text-xdl-text">after your application has been reviewed and approved</strong> by our team.
                            </p>
                            <div className="mt-4 space-y-3">
                                {[
                                    { title: "Accepted Payment Methods", detail: "Visa, Mastercard, American Express (with 3D Secure verification) and bank transfer." },
                                    { title: "Currency", detail: "Payments are processed in the currency displayed on your payment page (EUR, GBP, or USD)." },
                                    { title: "Payment Security", detail: "All card payments are secured with 3D Secure technology. We do not store your full card details." },
                                    { title: "Invoicing", detail: "A receipt will be sent to your registered email address upon successful payment." },
                                ].map(({ title, detail }) => (
                                    <div key={title} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{title}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{detail}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={RefreshCw} title="6. Cancellations & Refunds">
                            <div className="space-y-4">
                                <div className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                    <p className="text-xdl-text font-medium">Before Payment</p>
                                    <p className="text-xdl-text/50 text-xs">You may withdraw your application at any time before payment with no charge.</p>
                                </div>
                                <div className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                    <p className="text-xdl-text font-medium">Application Rejected by the Authority</p>
                                    <p className="text-xdl-text/50 text-xs">If the relevant national licensing authority rejects your application after payment, we will contact you to resolve the issue or provide a full refund of our service fee.</p>
                                </div>
                                <div className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                    <p className="text-xdl-text font-medium">Fraudulent Applications</p>
                                    <p className="text-xdl-text/50 text-xs">No refund will be issued if your application is rejected due to fraudulent, incomplete, or inaccurate information provided by you.</p>
                                </div>
                                <div className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                    <p className="text-xdl-text font-medium">After Processing Has Begun</p>
                                    <p className="text-xdl-text/50 text-xs">Once your application has been submitted to the relevant national licensing authority, cancellation may not be possible. Contact us immediately at contact@xpressdrivinglicense.com.</p>
                                </div>
                            </div>
                        </Section>

                        <Section icon={Ban} title="7. Prohibited Use">
                            <p>You may not use our Service to:</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "Submit false, misleading, or fraudulent information or documents",
                                    "Apply for a licence on behalf of another person without their explicit consent",
                                    "Circumvent any legal or regulatory requirements related to driving licences",
                                    "Attempt to manipulate, hack, or exploit any part of our platform",
                                    "Engage in any activity that violates applicable laws or regulations",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">
                                We reserve the right to terminate any account and report fraudulent activity to the relevant authorities.
                            </p>
                        </Section>

                        <Section icon={AlertTriangle} title="8. Limitation of Liability">
                            <p>
                                To the maximum extent permitted by law, Express Driving Licence shall not be liable for:
                            </p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {[
                                    "Rejection of an application by the relevant national licensing authority for reasons outside our control",
                                    "Delays caused by national licensing authorities, postal services, or third-party providers",
                                    "Inaccuracies resulting from incorrect information provided by the applicant",
                                    "Any indirect, incidental, or consequential damages arising from use of our Service",
                                    "Loss of data due to circumstances beyond our reasonable control",
                                ].map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">
                                Our total liability to you in connection with the Service shall not exceed the amount you paid for
                                the relevant application.
                            </p>
                        </Section>

                        <Section icon={Scale} title="9. Governing Law">
                            <p>
                                These Terms are governed by and construed in accordance with the laws of England and Wales.
                                Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts
                                of England and Wales, without prejudice to your rights as a consumer under the laws of your country
                                of residence.
                            </p>
                            <p className="mt-3">
                                If you are a consumer resident in the European Union, you may also have the right to refer disputes
                                to the EU Online Dispute Resolution platform at{" "}
                                <span className="text-xdl-cyan">ec.europa.eu/odr</span>.
                            </p>
                        </Section>

                        <Section icon={HelpCircle} title="10. Contact">
                            <p>
                                If you have any questions about these Terms of Service, please contact us:
                            </p>
                            <div className="mt-4 rounded-xl border border-xdl-cyan/20 bg-xdl-card/30 p-5 space-y-2">
                                <p className="text-xdl-text font-medium">Express Driving Licence</p>
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline text-sm">
                                    contact@xpressdrivinglicense.com
                                </a>
                            </div>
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
