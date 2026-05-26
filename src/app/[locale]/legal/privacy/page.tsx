import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Shield, Eye, Lock, Mail, Database, Globe, Cookie } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "legal.privacy" });
    return { title: t("meta") };
}

export default async function PrivacyPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("legal.privacy");
    const tl = await getTranslations("legal");

    const s2Items = Object.values(t.raw("s2.items") as Record<string, { label: string; value: string }>);
    const s3Items = Object.values(t.raw("s3.items") as Record<string, { purpose: string; basis: string; detail: string }>);
    const s4Items = Object.values(t.raw("s4.items") as Record<string, string>);
    const s5Items = Object.values(t.raw("s5.items") as Record<string, { type: string; period: string }>);
    const s6Items = Object.values(t.raw("s6.items") as Record<string, { right: string; desc: string }>);
    const s7Items = Object.values(t.raw("s7.items") as Record<string, { type: string; desc: string }>);

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />
            <main className="flex-1 py-20 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-12 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                <Shield className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">{tl("section")}</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">{t("title")}</h1>
                        <p className="text-xdl-text/50 text-sm">{t("lastUpdated")}</p>
                    </div>

                    <div className="prose prose-invert max-w-none space-y-10 text-xdl-text/70 text-sm leading-relaxed">

                        <Section icon={Eye} title={t("s1.title")}>
                            <p>{t("s1.p1")}</p>
                            <p>{t("s1.p2")} <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">contact@xpressdrivinglicense.com</a></p>
                        </Section>

                        <Section icon={Database} title={t("s2.title")}>
                            <p>{t("s2.intro")}</p>
                            <ul className="space-y-2 mt-3 list-none pl-0">
                                {s2Items.map(({ label, value }) => (
                                    <li key={label} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span><span className="text-xdl-text font-medium">{label}:</span> {value}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={Lock} title={t("s3.title")}>
                            <p>{t("s3.intro")}</p>
                            <div className="mt-4 space-y-3">
                                {s3Items.map(({ purpose, basis, detail }) => (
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

                        <Section icon={Globe} title={t("s4.title")}>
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

                        <Section icon={Database} title={t("s5.title")}>
                            <p>{t("s5.intro")}</p>
                            <ul className="mt-3 space-y-2 list-none pl-0">
                                {s5Items.map(({ type, period }) => (
                                    <li key={type} className="flex gap-3 items-start">
                                        <span className="w-1.5 h-1.5 rounded-full bg-xdl-cyan/60 mt-2 shrink-0" />
                                        <span><span className="text-xdl-text font-medium">{type}:</span> {period}</span>
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section icon={Shield} title={t("s6.title")}>
                            <p>{t("s6.intro")}</p>
                            <div className="mt-4 grid sm:grid-cols-2 gap-3">
                                {s6Items.map(({ right, desc }) => (
                                    <div key={right} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{right}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{desc}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-4">{t("s6.contact")}</p>
                        </Section>

                        <Section icon={Cookie} title={t("s7.title")}>
                            <p>{t("s7.intro")}</p>
                            <div className="mt-4 space-y-3">
                                {s7Items.map(({ type, desc }) => (
                                    <div key={type} className="rounded-xl border border-xdl-cyan/10 bg-xdl-card/30 p-4">
                                        <p className="text-xdl-text font-medium text-sm">{type}</p>
                                        <p className="text-xdl-text/50 text-xs mt-1">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Section>

                        <Section icon={Lock} title={t("s8.title")}>
                            <p>{t("s8.body")}</p>
                        </Section>

                        <Section icon={Globe} title={t("s9.title")}>
                            <p>{t("s9.body")}</p>
                        </Section>

                        <Section icon={Mail} title={t("s10.title")}>
                            <p>{t("s10.p1")}</p>
                            <p className="mt-3">
                                {t("s10.p2")}{" "}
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
