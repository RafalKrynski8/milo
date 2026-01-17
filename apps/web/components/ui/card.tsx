'use client';

import React from 'react';
import Link from 'next/link';

interface CardRootProps {
    children: React.ReactNode;
    href?: string;
    className?: string;
}

// Map colors to styles for standardization
const colorStyles = {
    blue: {
        accent: 'accent-blue',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    kaki: {
        accent: 'accent-kaki',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    indigo: {
        accent: 'accent-indigo',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    purple: {
        accent: 'accent-purple',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    pink: {
        accent: 'accent-pink',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    orange: {
        accent: 'accent-orange',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    red: {
        accent: 'accent-red',
        bgHover: 'group-hover:bg-accent-soft',
        borderHover: 'hover:border-accent-500',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    stone: {
        accent: 'accent-stone',
        bgHover: 'group-hover:bg-accent-50',
        borderHover: 'hover:border-accent-200',
        iconBg: 'bg-accent-100',
        iconText: 'text-accent-700',
        iconBgHover: 'group-hover:bg-accent-200',
    },
    transparent: {
        accent: '',
        bgHover: '',
        borderHover: '',
        iconBg: '',
        iconText: '',
        iconBgHover: '',
    }
};

type ColorTheme = keyof typeof colorStyles;

const CardContext = React.createContext<{ color: ColorTheme }>({ color: 'blue' });

export function CardRoot({ children, href, className, color = 'blue' }: CardRootProps & { color?: ColorTheme }) {
    const theme = colorStyles[color];
    const baseClasses = `bg-white rounded-xl p-6 shadow-sm border border-stone-200 transition-all h-full relative overflow-hidden flex flex-col hover:shadow-md ${theme.accent} ${theme.borderHover} ${theme.bgHover} ${className || ''}`;

    if (href) {
        return (
            <Link href={href} className="group h-full block">
                <CardContext.Provider value={{ color }}>
                    <div className={baseClasses}>
                        {children}
                    </div>
                </CardContext.Provider>
            </Link>
        );
    }

    return (
        <CardContext.Provider value={{ color }}>
            <div className={`group h-full block ${baseClasses}`}>
                {children}
            </div>
        </CardContext.Provider>
    );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={`mb-4 flex justify-between items-start ${className || ''}`}>{children}</div>;
}

export function CardIcon({ children, className }: { children: React.ReactNode; className?: string }) {
    const { color } = React.useContext(CardContext);
    const theme = colorStyles[color];
    
    return (
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${theme.iconBg} ${theme.iconText} ${theme.iconBgHover} ${className || ''}`}>
            {children}
        </div>
    );
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={`flex-1 ${className || ''}`}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
    return <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${className || ''}`}>{children}</h3>;
}

export function CardDescription({ children, className }: { children: React.ReactNode; className?: string }) {
    return <p className={`text-sm text-gray-500 ${className || ''}`}>{children}</p>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={`mt-4 flex items-center gap-2 ${className || ''}`}>{children}</div>;
}

export function CardBadge({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "new" | "locked" }) {
    let classes = "text-xs font-bold px-2 py-1 rounded-md";
    if (variant === "new") classes += " accent-indigo bg-accent-100 text-accent-700";
    if (variant === "locked") classes += " accent-stone bg-accent-100 text-accent-700";
    if (variant === "default") classes += " accent-green bg-accent-100 text-accent-700";

    return <span className={classes}>{children}</span>;
}

// Backward compatibility or for dot notation if it works (but we use named exports generally now)
export const Card = {
    Root: CardRoot,
    Header: CardHeader,
    Icon: CardIcon,
    Content: CardContent,
    Title: CardTitle,
    Description: CardDescription,
    Footer: CardFooter,
    Badge: CardBadge
};
