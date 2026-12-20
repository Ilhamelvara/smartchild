import React from 'react';
import { cn } from '@/lib/utils';

export function Label({ className, children, required, ...props }) {
    return (
        <label className={cn('block text-xs font-semibold text-[#292638] mb-1.5', className)} {...props}>
            {children}
            {required && <span className="text-[#D91B8B] ml-0.5">*</span>}
        </label>
    );
}

export const Input = React.forwardRef(function Input({ className, error, ...props }, ref) {
    return (
        <input
            ref={ref}
            className={cn(
                'w-full h-10 rounded-xl border bg-white px-3.5 text-sm text-[#292638] placeholder:text-[#a4a0b0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00A8A2]/30 focus:border-[#00A8A2]',
                error ? 'border-[#D91B8B]' : 'border-[#e2dde9]',
                className
            )}
            {...props}
        />
    );
});

export const Textarea = React.forwardRef(function Textarea({ className, error, ...props }, ref) {
    return (
        <textarea
            ref={ref}
            className={cn(
                'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#292638] placeholder:text-[#a4a0b0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00A8A2]/30 focus:border-[#00A8A2]',
                error ? 'border-[#D91B8B]' : 'border-[#e2dde9]',
                className
            )}
            {...props}
        />
    );
});

export const Select = React.forwardRef(function Select({ className, error, children, ...props }, ref) {
    return (
        <select
            ref={ref}
            className={cn(
                'w-full h-10 rounded-xl border bg-white px-3.5 text-sm text-[#292638] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00A8A2]/30 focus:border-[#00A8A2]',
                error ? 'border-[#D91B8B]' : 'border-[#e2dde9]',
                className
            )}
            {...props}
        >
            {children}
        </select>
    );
});

export function FieldError({ message }) {
    if (!message) return null;
    return <p className="mt-1 text-xs font-medium text-[#D91B8B]">{message}</p>;
}
