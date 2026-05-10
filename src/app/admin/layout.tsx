import { redirect } from "next/navigation";
import { checkIsAdmin } from "@/lib/user";
import {
    AdminSidebar,
    AdminSidebarMobileTrigger,
} from "@/components/admin-sidebar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) redirect("/");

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
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-xdl-deeper">
                            <span className="text-xs font-bold text-xdl-cyan">XDL</span>
                        </div>
                        <span className="font-semibold">Express DL</span>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
        </div>
    );
}
