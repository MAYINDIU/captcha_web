import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { PageHeader } from '@/components/ui/page-header';
import { StatusChip } from '@/components/ui/status-chip';
import { TableShell } from '@/components/ui/table-shell';
import { apiData, currency, formatDate } from '@/lib/utils';

export default function WithdrawalsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['withdrawals'], queryFn: adminApi.listWithdrawals });
  const list = apiData<any[]>(data, []);
  const [notes, setNotes] = useState('Reviewed by admin.');
  const approve = useMutation({ mutationFn: ({ id, notes }: any) => adminApi.approveWithdrawal(id, notes), onSuccess: () => qc.invalidateQueries({ queryKey: ['withdrawals'] }) });
  const reject = useMutation({ mutationFn: ({ id, notes }: any) => adminApi.rejectWithdrawal(id, notes), onSuccess: () => qc.invalidateQueries({ queryKey: ['withdrawals'] }) });
  const paid = useMutation({ mutationFn: ({ id, notes }: any) => adminApi.markWithdrawalPaid(id, notes), onSuccess: () => qc.invalidateQueries({ queryKey: ['withdrawals'] }) });
  const summary = useMemo(() => ({ pending: list.filter((w) => w.status === 'pending').length, approved: list.filter((w) => w.status === 'approved').length, rejected: list.filter((w) => w.status === 'rejected').length, paid: list.filter((w) => w.status === 'paid').length }), [list]);

  return (
    <div>
      <PageHeader title="Withdrawals" subtitle="Review and manage payout requests." action={<div className="w-64"><input value={notes} onChange={(e) => setNotes(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" placeholder="Action notes" /></div>} />
      <div className="mb-6 grid gap-4 md:grid-cols-4">{Object.entries(summary).map(([k, v]) => <div key={k} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-soft"><div className="text-sm capitalize text-slate-500">{k}</div><div className="mt-2 text-2xl font-bold">{v}</div></div>)}</div>
      <TableShell title="Withdrawal Queue">
        {isLoading ? <div className="p-5 text-sm text-slate-500">Loading withdrawals...</div> : (
          <DataTable columns={['ID', 'User', 'Amount', 'Method', 'Status', 'Date', 'Actions']} rows={list.map((item: any) => (
            <tr key={item.id}>
              <td className="px-5 py-4">#{item.id}</td>
              <td className="px-5 py-4">{item.user?.name || item.user_id || '-'}</td>
              <td className="px-5 py-4">{currency(item.amount)}</td>
              <td className="px-5 py-4">{item.method || '-'}</td>
              <td className="px-5 py-4"><StatusChip status={item.status} /></td>
              <td className="px-5 py-4">{formatDate(item.created_at)}</td>
              <td className="px-5 py-4"><div className="flex flex-wrap gap-2"><Button variant="secondary" className="px-3 py-2 text-xs" onClick={() => approve.mutate({ id: item.id, notes })}>Approve</Button><Button variant="danger" className="px-3 py-2 text-xs" onClick={() => reject.mutate({ id: item.id, notes })}>Reject</Button><Button variant="success" className="px-3 py-2 text-xs" onClick={() => paid.mutate({ id: item.id, notes })}>Paid</Button></div></td>
            </tr>
          ))} />
        )}
      </TableShell>
    </div>
  );
}
