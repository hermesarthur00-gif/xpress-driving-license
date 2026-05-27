"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [open, setOpen] = useState(false);

    return (
        <div
            className={cn(
                "border rounded-xl overflow-hidden transition-all",
                open
                    ? "border-xdl-cyan/40 bg-xdl-card/70"
                    : "border-xdl-cyan/10 bg-xdl-card/30 hover:border-xdl-cyan/25"
            )}
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
            >
                <span className="font-medium text-sm text-xdl-text leading-snug">
                    {question}
                </span>
                <span
                    className={cn(
                        "shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                        open
                            ? "border-xdl-cyan text-xdl-cyan bg-xdl-cyan/10"
                            : "border-xdl-text/20 text-xdl-text/40"
                    )}
                >
                    {open ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                </span>
            </button>
            {open && (
                <div className="px-5 pb-5">
                    <p className="text-sm text-xdl-text/55 leading-relaxed border-t border-xdl-cyan/10 pt-4">
                        {answer}
                    </p>
                </div>
            )}
        </div>
    );
}

export default function LandingFAQ() {
    const t = useTranslations("landing.faq");
    const items = [1, 2, 3, 4, 5, 6] as const;

    return (
        <section id="faq" className="py-24 px-4 md:px-6 bg-xdl-deeper">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-widest text-xdl-violet/70">
                        {t("preTitle")}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-xdl-text">
                        {t("title")}
                    </h2>
                    <p className="text-xdl-text/50 text-sm">{t("subtitle")}</p>
                </div>

                <div className="space-y-3">
                    {items.map((num) => (
                        <FAQItem
                            key={num}
                            question={t(`items.${num}.q`)}
                            answer={t(`items.${num}.a`)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
