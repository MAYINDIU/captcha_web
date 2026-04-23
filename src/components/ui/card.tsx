import { cn } from '@/lib/utils';

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('rounded-[20px] border border-slate-200 bg-white shadow-soft', className)}>{children}</div>;
}
