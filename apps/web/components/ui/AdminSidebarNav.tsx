"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/admin", label: "📊 Dashboard" },
    { href: "/admin/grades", label: "🎖️ Grades" },
    { href: "/admin/standards", label: "💪 Standards Physiques" },
    { href: "/admin/encyclopedie", label: "📚 Encyclopédie" },
];

type AdminSidebarNavProps = {
    className?: string;
};

export default function AdminSidebarNav({ className = "" }: AdminSidebarNavProps) {
    const pathname = usePathname();

    return (
        <nav className={`space-y-2 ${className}`}>
            {navLinks.map((link) => {
                const isActive =
                    link.href === "/admin"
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
