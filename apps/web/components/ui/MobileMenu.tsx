"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/encyclopedie", label: "Encyclopédie" },
    { href: "/outils/drill-otan", label: "Drill OTAN" },
    { href: "/academy", label: "Academy" },
];

export default function MobileMenu() {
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
                    className={`absolute right-0 top-0 flex h-full w-72 flex-col bg-white text-milo-kaki-700 shadow-2xl transition-transform ${
                        open ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em]">Menu</span>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Fermer le menu"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-200 text-milo-kaki-700 transition hover:bg-stone-100"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <div className="flex-1 min-h-0 flex flex-col">
                        <div className="flex-1 min-h-0 overflow-y-auto">
                            <nav className="flex flex-col gap-2 px-5 py-6">
                                {navLinks.map((link) => {
                                    const isActive =
                                        link.href === "/"
                                            ? pathname === link.href
                                            : pathname?.startsWith(link.href);

                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className={`rounded-lg px-3 py-2 text-base transition ${
                                                isActive
                                                    ? "bg-milo-kaki-50 font-semibold"
                                                    : "opacity-80 hover:bg-milo-kaki-50 hover:opacity-100"
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="px-5 pb-6 space-y-3">
                            <ThemeToggle showLabel className="w-full justify-center" />
                            <Link
                                href="/login"
                                className="inline-flex w-full items-center justify-center rounded-lg bg-milo-kaki-500 px-4 py-3 font-semibold text-white transition hover:opacity-90"
                            >
                                Connexion
                            </Link>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
