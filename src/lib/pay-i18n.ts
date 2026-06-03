import prisma from "@/lib/prisma";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import de from "../../messages/de.json";
import it from "../../messages/it.json";
import pt from "../../messages/pt.json";
import es from "../../messages/es.json";
import nl from "../../messages/nl.json";
import pl from "../../messages/pl.json";
import be from "../../messages/be.json";
import ch from "../../messages/ch.json";

const MESSAGES = { en, fr, de, it, pt, es, nl, pl, be, ch } as const;

export type PayMessages = (typeof en)["pay"];

export function getPayMessages(locale: string): PayMessages {
    const l = locale in MESSAGES ? locale : "en";
    return MESSAGES[l as keyof typeof MESSAGES].pay;
}

/** Résout la locale depuis PaymentPage → LicenseRequest. Fallback "en". */
export async function getPayLocale(paymentPageId: string): Promise<string> {
    const page = await prisma.paymentPage.findUnique({
        where: { id: paymentPageId },
        select: { licenseRequest: { select: { locale: true } } },
    });
    return page?.licenseRequest?.locale ?? "en";
}

/** Récupère les coordonnées bancaires pour la locale donnée. */
export async function getBankSettings(locale: string) {
    const settings = await prisma.bankTransferSettings.findUnique({
        where: { locale },
        select: { titulaire: true, iban: true, bic: true },
    });
    return settings ?? null;
}
