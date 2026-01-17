import type { Metadata } from "next";
import ThemeToggle from "@/components/ui/ThemeToggle";
import AdminMobileMenu from "@/components/ui/AdminMobileMenu";
import AdminSidebarNav from "@/components/ui/AdminSidebarNav";
import { signOut } from "../login/actions";

export const metadata: Metadata = {
    title: "Admin - Milo",
    description: "Interface d'administration Milo",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-dvh bg-stone-50 flex flex-col md:flex-row">
            <header className="md:hidden bg-milo-kaki-700 text-white shadow-lg">
                <div className="flex items-center justify-between px-4 py-4">
                    <div>
                        <h1 className="text-lg font-bold">MILO</h1>
                        <p className="text-xs text-milo-sand-500">Administration</p>
                    </div>
                    <AdminMobileMenu onSignOut={signOut} />
                </div>
            </header>

            {/* Sidebar */}
            <aside className="hidden md:flex w-64 bg-milo-kaki-700 text-white flex-col min-h-0">
                <div className="p-6 border-b border-milo-kaki-600">
                    <h1 className="text-2xl font-bold">MILO</h1>
                    <p className="text-sm text-milo-sand-500">Administration</p>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto">
                    <AdminSidebarNav className="p-4" />
                </div>

                <div className="p-4 border-t border-milo-kaki-600">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-milo-kaki-500 rounded-full flex items-center justify-center">
                            <span className="font-bold">AD</span>
                        </div>
                        <div className="text-sm">
                            <div className="font-semibold">Admin User</div>
                            <div className="text-milo-sand-500">admin@milo.be</div>
                        </div>
                    </div>
                    <ThemeToggle
                        showLabel
                        className="w-full justify-center border-white/20 bg-white/10 text-white hover:bg-white/20 mb-3"
                    />
                    <form action={signOut}>
                        <button type="submit" className="w-full px-4 py-2 bg-milo-kaki-600 rounded-lg hover:bg-milo-kaki-500 transition text-sm text-left flex justify-center">
                            Déconnexion
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-6 md:p-8">{children}</div>
            </main>
        </div >
    );
}
