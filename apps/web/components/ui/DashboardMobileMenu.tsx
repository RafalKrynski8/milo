"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import StreakCounter from "@/components/gamification/StreakCounter";
import ThemeToggle from "@/components/ui/ThemeToggle";
import DashboardSidebarNav from "@/components/ui/DashboardSidebarNav";

type DashboardMobileMenuProps = {
    streak?: number | null;
    onSignOut: (formData: FormData) => void | Promise<void>;
};

export default function DashboardMobileMenu({ streak, onSignOut }: DashboardMobileMenuProps) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = open ? "hidden" : previousOverflow;

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open]);

    return (
        <div className="md:hidden">
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Ouvrir le menu"
                aria-expanded={open}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 transition hover:bg-white/20"
            >
                <Menu size={20} />
            </button>

            <div
                className={`fixed inset-0 z-50 transition ${open ? "" : "pointer-events-none"}`}
                aria-hidden={!open}
            >
                <div
                    className={`absolute inset-0 bg-black/50 transition-opacity ${
                        open ? "opacity-100" : "opacity-0"
                    }`}
                    onClick={() => setOpen(false)}
                />

                <aside
                    role="dialog"
                    aria-modal="true"
                    className={`absolute left-0 top-0 flex h-full w-72 flex-col bg-milo-kaki-700 text-white shadow-2xl transition-transform ${
                        open ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
                                MI
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                                    Milo
                                </p>
                                <span className="text-xs text-milo-sand-500">Espace Personnel</span>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Fermer le menu"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-white transition hover:bg-white/10"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <div className="flex-1 min-h-0 flex flex-col">
                        <div className="flex-1 min-h-0 overflow-y-auto">
                            <div className="px-5 pt-5">
                                {streak !== null && streak !== undefined && (
                                    <StreakCounter streak={streak} />
                                )}
                            </div>
                            <DashboardSidebarNav className="px-5 py-6" />
                        </div>

                        <div className="px-5 pb-6 space-y-3">
                            <ThemeToggle
                                showLabel
                                className="w-full justify-center border-white/20 bg-white/10 text-white hover:bg-white/20"
                            />
                            <form action={onSignOut}>
                                <button
                                    type="submit"
                                    className="inline-flex w-full items-center justify-center rounded-lg bg-milo-kaki-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-milo-kaki-500"
                                >
                                    Déconnexion
                                </button>
                            </form>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
