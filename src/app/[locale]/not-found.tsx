import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function NotFound() {
    const t = await getTranslations("notFound");

    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4">
            <div className="text-center space-y-8 max-w-md">
                <p className="text-[9rem] leading-none font-bold bg-linear-to-r from-xdl-cyan via-xdl-violet to-xdl-cyan bg-clip-text text-transparent xdl-gradient-animated select-none">
                    404
                </p>
                <div className="space-y-3">
                    <h1 className="text-2xl font-bold text-xdl-text">{t("title")}</h1>
                    <p className="text-xdl-text/50 text-sm leading-relaxed">{t("subtitle")}</p>
                </div>
                <Link href="/">
                    <Button className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-all">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {t("button")}
                    </Button>
                </Link>
            </div>
        </div>
    );
}
