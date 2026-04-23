import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
  success: 'bg-emerald-500 text-white hover:bg-emerald-600',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
};

export function Button({ className, children, variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60', variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
