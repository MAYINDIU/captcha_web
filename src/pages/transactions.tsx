import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { Select } from '@/components/ui/select';
import { StatusChip } from '@/components/ui/status-chip';
import { TableShell } from '@/components/ui/table-shell';
import { apiData, currency, formatDate } from '@/lib/utils';

export default function TransactionsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['transactions'], queryFn: adminApi.listTransactions });
  const list = apiData<any[]>(data, []);
  const [form, setForm] = useState({ user_id: '2', type: 'credit', source: 'admin_adjustment', amount: '100', status: 'completed', description: 'Manual wallet funding' });
  const createTx = useMutation({ mutationFn: adminApi.createTransaction, onSuccess: () => qc.invalidateQueries({ queryKey: ['transactions'] }) });

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div>
        <PageHeader title="Transactions" subtitle="Track platform credits, debits, and adjustments." />
        <TableShell title="Transaction Ledger">
          {isLoading ? <div className="p-5 text-sm text-slate-500">Loading transactions...</div> : <DataTable columns={['ID', 'User', 'Type', 'Source', 'Amount', 'Status', 'Date']} rows={list.map((item: any) => <tr key={item.id}><td className="px-5 py-4">#{item.id}</td><td className="px-5 py-4">{item.user?.name || item.user_id || '-'}</td><td className="px-5 py-4 capitalize">{item.type || '-'}</td><td className="px-5 py-4">{item.source || '-'}</td><td className="px-5 py-4">{currency(item.amount)}</td><td className="px-5 py-4"><StatusChip status={item.status} /></td><td className="px-5 py-4">{formatDate(item.created_at)}</td></tr>)} />}
        </TableShell>
      </div>
      <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-soft">
        <div className="text-sm font-semibold text-slate-900">Create Transaction</div>
        <div className="mt-4 space-y-4">
          <div><label className="mb-2 block text-sm font-medium">User ID</label><Input value={form.user_id} onChange={(e) => setForm({ ...form, user_id: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Type</label><Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="credit">Credit</option><option value="debit">Debit</option></Select></div>
          <div><label className="mb-2 block text-sm font-medium">Source</label><Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Amount</label><Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Status</label><Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="completed">Completed</option><option value="pending">Pending</option></Select></div>
          <div><label className="mb-2 block text-sm font-medium">Description</label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <Button className="w-full" onClick={() => createTx.mutate({ ...form, user_id: Number(form.user_id), amount: Number(form.amount) })}>{createTx.isPending ? 'Saving...' : 'Create Transaction'}</Button>
        </div>
      </div>
    </div>
  );
}
