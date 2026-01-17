import type { Metadata } from "next";
import MobileMenu from "@/components/ui/MobileMenu";
import PublicDesktopNav from "@/components/ui/PublicDesktopNav";
import "@milo/ui/global.css";

export const metadata: Metadata = {
    title: "Milo - Compagnon Militaire",
    description: "Encyclopédie, standards physiques et outils pour le personnel militaire",
};

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
            <body className="antialiased bg-stone-50 min-h-dvh flex flex-col">
                <header className="bg-milo-kaki-700 text-white shadow-lg">
                    <nav className="container mx-auto px-4 py-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl font-bold">MILO</h1>
                                    <span className="hidden text-sm text-milo-sand-500 sm:inline">
                                        Compagnon Militaire
                                    </span>
                                </div>
                                <MobileMenu />
                            </div>
                            <PublicDesktopNav />
                        </div>
                    </nav>
                </header>
                <main className="flex-1">
                    {children}
                </main>
                <footer className="bg-milo-kaki-700 text-white mt-auto">
                    <div className="container mx-auto px-4 py-6 text-center text-sm">
                        <p>&copy; 2026 Milo - Défense Belge</p>
                    </div>
                </footer>
            </body>
        </html>
    );
}
