import { cn, statusColor } from '@/lib/utils';

export function StatusChip({ status }: { status?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize', statusColor(status))}>
      {status || 'unknown'}
    </span>
  );
}
