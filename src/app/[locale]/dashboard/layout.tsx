import { setRequestLocale } from "next-intl/server";
import DashboardNav from "@/components/dashboard/dashboard-nav";

type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export default async function DashboardLayout({ children, params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <>
            <DashboardNav />
            <main className="pt-16">{children}</main>
        </>
    );
}
