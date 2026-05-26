import { setRequestLocale, getTranslations } from "next-intl/server";
import LandingHeader from "@/components/landing/landing-header";
import LandingFooter from "@/components/landing/landing-footer";
import { Building2, Globe, Server, Mail, Phone } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "legal.mentions" });
    return { title: t("meta") };
}

export default async function MentionsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("legal.mentions");
    const tl = await getTranslations("legal");

    return (
        <div className="min-h-screen bg-xdl-dark flex flex-col">
            <LandingHeader />
            <main className="flex-1 py-20 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-12 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/20 flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-xdl-cyan" />
                            </div>
                            <p className="text-xs font-mono uppercase tracking-widest text-xdl-cyan/60">{tl("section")}</p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-xdl-text">{t("title")}</h1>
                        <p className="text-xdl-text/50 text-sm">{t("subtitle")}</p>
                    </div>

                    <div className="space-y-8 text-xdl-text/70 text-sm leading-relaxed">

                        <Card icon={Building2} title={t("publisher.title")}>
                            <Row label={t("publisher.companyName")} value="Express Driving Licence" />
                            <Row label={t("publisher.legalForm")} value={t("publisher.legalFormValue")} />
                            <Row label={t("publisher.address")} value={t("publisher.addressValue")} />
                            <Row label={t("publisher.email")} value="contact@xpressdrivinglicense.com" link="mailto:contact@xpressdrivinglicense.com" />
                            <Row label={t("publisher.website")} value="xpressdrivinglicense.com" />
                        </Card>

                        <Card icon={Globe} title={t("pubDir.title")}>
                            <p className="text-xdl-text/60">
                                {t("pubDir.body")}{" "}
                                <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                    contact@xpressdrivinglicense.com
                                </a>
                            </p>
                        </Card>

                        <Card icon={Server} title={t("hosting.title")}>
                            <Row label={t("hosting.provider")} value="Vercel Inc." />
                            <Row label={t("hosting.address")} value={t("hosting.addressValue")} />
                            <Row label={t("hosting.website")} value="vercel.com" />
                            <p className="text-xdl-text/50 text-xs mt-2">{t("hosting.note")}</p>
                        </Card>

                        <Card icon={Mail} title={t("contact.title")}>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Mail className="w-4 h-4 text-xdl-cyan/60 shrink-0" />
                                    <a href="mailto:contact@xpressdrivinglicense.com" className="text-xdl-cyan hover:underline">
                                        contact@xpressdrivinglicense.com
                                    </a>
                                </div>
                            </div>
                            <p className="text-xdl-text/50 text-xs mt-3">{t("contact.note")}</p>
                        </Card>

                        <Card icon={Globe} title={t("ip.title")}>
                            <p>{t("ip.p1")}</p>
                            <p className="mt-3">{t("ip.p2")}</p>
                        </Card>

                        <Card icon={Globe} title={t("law.title")}>
                            <p>{t("law.body")}</p>
                        </Card>

                        <Card icon={Phone} title={t("mediation.title")}>
                            <p>{t("mediation.p1")}</p>
                            <p className="mt-3">{t("mediation.p2")}</p>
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
