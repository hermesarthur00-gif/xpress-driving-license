import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
    AdminSidebar,
    AdminSidebarMobileTrigger,
} from "@/components/admin-sidebar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { userId } = await auth();

    if (!userId) {
        redirect("/");
    }

    return (
        <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Sidebar desktop */}
            <AdminSidebar />

            {/* Contenu principal */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Header mobile avec trigger */}
                <header className="flex h-14 items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 lg:hidden">
                    <AdminSidebarMobileTrigger />
                    <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-black dark:bg-white">
                            <span className="text-xs font-bold text-white dark:text-black">
                                M
                            </span>
                        </div>
                        <span className="font-semibold">Mollie Pay</span>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
        </div>
    );
}
