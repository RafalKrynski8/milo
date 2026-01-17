"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/dashboard", label: "📊 Dashboard" },
    { href: "/academy", label: "🎓 Academy" },
    { href: "/encyclopedie", label: "📚 Encyclopédie" },
    { href: "/outils/drill-otan", label: "📡 Drill OTAN" },
];

type DashboardSidebarNavProps = {
    className?: string;
};

export default function DashboardSidebarNav({ className = "" }: DashboardSidebarNavProps) {
    const pathname = usePathname();

    return (
        <nav className={`space-y-2 ${className}`}>
            {navLinks.map((link) => {
                const isActive =
                    link.href === "/dashboard"
                        ? pathname === link.href
                        : pathname?.startsWith(link.href);

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`block px-4 py-3 rounded-lg transition ${
                            isActive
                                ? "bg-milo-kaki-600 font-semibold"
                                : "hover:bg-milo-kaki-600/80"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
}
