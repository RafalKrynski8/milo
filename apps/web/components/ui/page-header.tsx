'use client';

import React from 'react';

export function PageHeaderRoot({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <header className={`mb-8 md:mb-12 text-center ${className || ''}`}>
            {children}
        </header>
    );
}

export function PageHeaderKicker({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <span className={`text-sm font-bold tracking-widest text-milo-blue-500 uppercase mb-2 block ${className || ''}`}>
            {children}
        </span>
    );
}

export function PageHeaderTitle({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <h1 className={`text-title heading-shadow text-gray-900 mb-4 ${className || ''}`}>
            {children}
        </h1>
    );
}

export function PageHeaderDescription({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <p className={`text-lead text-gray-600 max-w-2xl mx-auto ${className || ''}`}>
            {children}
        </p>
    );
}

// Backward compatibility (optional, but we switch to named exports in app)
export const PageHeader = {
    Root: PageHeaderRoot,
    Kicker: PageHeaderKicker,
    Title: PageHeaderTitle,
    Description: PageHeaderDescription
};
