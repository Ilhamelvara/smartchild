import React from 'react';
import { cn } from '@/lib/utils';

const VARIANTS = {
    default: 'bg-[#F28C28] text-white hover:bg-[#dc7a1b] shadow-sm',
    teal: 'bg-[#00A8A2] text-white hover:bg-[#008f8a] shadow-sm',
    purple: 'bg-[#60349B] text-white hover:bg-[#4e2881] shadow-sm',
    outline: 'border border-[#00A8A2] text-[#00A8A2] bg-white hover:bg-[#E6F6F5]',
    secondary: 'border border-[#e4dfee] text-[#292638] bg-white hover:bg-[#f7f4fb]',
    ghost: 'text-[#292638] hover:bg-[#f1eaf9]/60',
    danger: 'bg-[#D91B8B] text-white hover:bg-[#b51672] shadow-sm',
    success: 'bg-[#25A65A] text-white hover:bg-[#1e8a4a] shadow-sm',
};

const SIZES = {
    sm: 'h-9 px-3.5 text-xs rounded-lg',
    md: 'h-10 px-4 text-sm rounded-xl',
    lg: 'h-12 px-6 text-sm rounded-xl font-semibold',
    icon: 'h-9 w-9 rounded-lg',
};

export const Button = React.forwardRef(function Button(
    { className, variant = 'default', size = 'md', type = 'button', ...props },
    ref
) {
    return (
        <button
            ref={ref}
            type={type}
            className={cn(
                'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8A2]/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
                VARIANTS[variant] || VARIANTS.default,
                SIZES[size] || SIZES.md,
                className
            )}
            {...props}
        />
    );
});
