"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/encyclopedie", label: "Encyclopédie" },
    { href: "/outils/drill-otan", label: "Drill OTAN" },
    { href: "/academy", label: "Academy" },
];

export default function PublicDesktopNav() {
    const pathname = usePathname();

    return (
        <div className="hidden flex-wrap items-center gap-4 text-sm md:flex md:text-base">
            {navLinks.map((link) => {
                const isActive =
                    link.href === "/"
                        ? pathname === link.href
                        : pathname?.startsWith(link.href);

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`transition ${
                            isActive
                                ? "text-milo-sand-500 font-semibold"
                                : "hover:text-milo-sand-500"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                    >
                        {link.label}
                    </Link>
                );
            })}
            <ThemeToggle className="border-white/20 bg-white/10 text-white hover:bg-white/20" />
            <Link
                href="/login"
                className="rounded bg-milo-kaki-500 px-4 py-2 font-semibold hover:opacity-90 transition"
            >
                Connexion
            </Link>
        </div>
    );
}
