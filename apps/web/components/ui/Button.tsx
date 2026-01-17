import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
    const baseClasses = "px-6 py-3 rounded-lg font-semibold transition";
    const variantClasses = {
        primary: "accent-kaki bg-accent-500 text-white hover:bg-accent-600",
        secondary: "accent-kaki border-2 border-accent-500 text-accent-700 hover:bg-accent-50",
        danger: "accent-red bg-accent-600 text-white hover:bg-accent-700"
    };

    return (
        <button
            className={`${baseClasses} ${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
