import { setRequestLocale, getTranslations } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { FileText, CreditCard, AlertTriangle, CheckCircle, Scale, RefreshCw, Ban, HelpCircle } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "legal.terms" });
    return { title: t("meta") };
}

export default async function TermsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("legal.terms");
    const tl = await getTranslations("legal");

    const s2Items = Object.values(t.raw("s2.items") as Record<string, string>);
    const s3Items = Object.values(t.raw("s3.items") as Record<string, string>);
    const s4Items = Object.values(t.raw("s4.items") as Record<string, string>);
    const s5Items = Object.values(t.raw("s5.items") as Record<string, { title: string; detail: string }>);
    const s6Items = Object.values(t.raw("s6.items") as Record<string, { title: string; detail: string }>);
    const s7Items = Object.values(t.raw("s7.items") as Record<string, string>);
    const s8Items = Object.values(t.raw("s8.items") as Record<string, string>);

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />
            <main className="flex-1 py-20 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-12 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                <FileText className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">{tl("section")}</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">{t("title")}</h1>
                        <p className="text-xdl-text/50 text-sm">{t("lastUpdated")}</p>
                    </div>

                    <div className="space-y-10 text-xdl-text/70 text-sm leading-relaxed">

                        <Section icon={CheckCircle} title={t("s1.title")}>
                            <p>{t("s1.p1")}</p>
                            <p>{t("s1.p2")}</p>
                        </Section>

                        <Section icon={FileText} title={t("s2.title")}>
                            <p>{t("s2.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s2Items.map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 mt-4">
                                <p className="text-yellow-400/80 text-xs">
                                    {t("s2.warning")}
                                </p>
                            </div>
                        </Section>

                        <Section icon={CheckCircle} title={t("s3.title")}>
                            <p>{t("s3.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s3Items.map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={FileText} title={t("s4.title")}>
                            <p>{t("s4.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s4Items.map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">{t("s4.note")}</p>
                        </Section>

                        <Section icon={CreditCard} title={t("s5.title")}>
                            <p>{t("s5.intro")}</p>
                            <div className="mt-4 space-y-3">
                                {s5Items.map(({ title, detail }) => (
                                    <div key={title} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{title}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{detail}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={RefreshCw} title={t("s6.title")}>
                            <div className="space-y-4">
                                {s6Items.map(({ title, detail }) => (
                                    <div key={title} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4 space-y-1">
                                        <p className="text-xdl-text font-medium">{title}</p>
                                        <p className="text-xdl-text/50 text-xs">{detail}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={Ban} title={t("s7.title")}>
                            <p>{t("s7.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s7Items.map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">{t("s7.note")}</p>
                        </Section>

                        <Section icon={AlertTriangle} title={t("s8.title")}>
                            <p>{t("s8.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s8Items.map((item) => (
                                    <li key={item} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4">{t("s8.note")}</p>
                        </Section>

                        <Section icon={Scale} title={t("s9.title")}>
                            <p>{t("s9.p1")}</p>
                            <p className="mt-3">{t("s9.p2")}</p>
                        </Section>

                        <Section icon={HelpCircle} title={t("s10.title")}>
                            <p>{t("s10.intro")}</p>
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
