import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["en", "fr", "it", "pt", "de", "es", "nl", "pl", "be", "ch"],
    defaultLocale: "en",
    localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

// Market → locale mapping reference:
// UK          → en (default)
// France      → fr
// Belgium     → be (nl, FOD)
// Switzerland → ch (de, ASTRA)
// Italy       → it
// Portugal    → pt
// Germany     → de
// Spain       → es
// Netherlands → nl
// Poland      → pl
