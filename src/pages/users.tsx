import { useMemo, useState } from 'react';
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

export default function UsersPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-users'], queryFn: adminApi.listUsers });
  const users = apiData<any[]>(data, []);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<any | null>(null);
  const [balanceAmount, setBalanceAmount] = useState('50');
  const [balanceReason, setBalanceReason] = useState('Manual adjustment');

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => adminApi.updateUserStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  });
  const adjustBalance = useMutation({
    mutationFn: ({ id, amount, reason }: { id: number; amount: number; reason: string }) => adminApi.adjustUserBalance(id, { action: 'credit', amount, reason }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  });
  const updateCaptcha = useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) => adminApi.updateCaptchaSettings(id, { captcha_access_enabled: enabled, captcha_limit_per_day: 10 }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }),
  });

  const filtered = useMemo(() => users.filter((u) => {
    const term = search.toLowerCase();
    const matchesSearch = !term || [u.name, u.email, u.phone].some((value) => String(value || '').toLowerCase().includes(term));
    const matchesStatus = statusFilter === 'all' || String(u.status || '').toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  }), [users, search, statusFilter]);

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div>
        <PageHeader title="Users" subtitle="Manage registered users, balance, status, and captcha access." />
        <TableShell title="All Users" action={<div className="flex gap-3"><Input placeholder="Search users..." className="w-64" value={search} onChange={(e) => setSearch(e.target.value)} /><Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40"><option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option><option value="blocked">Blocked</option><option value="pending">Pending</option></Select></div>}>
          {isLoading ? <div className="p-5 text-sm text-slate-500">Loading users...</div> : (
            <DataTable columns={['User', 'Email', 'Balance', 'Status', 'Captcha', 'Joined', 'Actions']} rows={filtered.map((user: any) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="px-5 py-4"><button className="font-semibold text-brand-700" onClick={() => setSelected(user)}>{user.name || `User #${user.id}`}</button></td>
                <td className="px-5 py-4 text-slate-600">{user.email || '-'}</td>
                <td className="px-5 py-4">{currency(user.wallet_balance ?? user.balance)}</td>
                <td className="px-5 py-4"><StatusChip status={user.status} /></td>
                <td className="px-5 py-4 text-slate-600">{user.captcha_access_enabled ? 'Enabled' : 'Disabled'}</td>
                <td className="px-5 py-4 text-slate-600">{formatDate(user.created_at)}</td>
                <td className="px-5 py-4"><div className="flex gap-2"><Button variant="secondary" className="px-3 py-2 text-xs" onClick={() => updateStatus.mutate({ id: user.id, status: user.status === 'active' ? 'inactive' : 'active' })}>Toggle</Button><Button variant="secondary" className="px-3 py-2 text-xs" onClick={() => updateCaptcha.mutate({ id: user.id, enabled: !user.captcha_access_enabled })}>Captcha</Button></div></td>
              </tr>
            ))} />
          )}
        </TableShell>
      </div>

      <div className="space-y-6">
        <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-soft">
          <div className="text-sm font-semibold text-slate-900">User Quick Panel</div>
          {selected ? (
            <div className="mt-4 space-y-4">
              <div>
                <div className="text-lg font-bold">{selected.name}</div>
                <div className="text-sm text-slate-500">{selected.email}</div>
              </div>
              <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm">
                <div>Phone: {selected.phone || '-'}</div>
                <div>Balance: {currency(selected.wallet_balance ?? selected.balance)}</div>
                <div>Status: <span className="capitalize">{selected.status || 'unknown'}</span></div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Add Balance</label>
                <Input value={balanceAmount} onChange={(e) => setBalanceAmount(e.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Reason</label>
                <Input value={balanceReason} onChange={(e) => setBalanceReason(e.target.value)} />
              </div>
              <Button className="w-full" onClick={() => adjustBalance.mutate({ id: selected.id, amount: Number(balanceAmount || 0), reason: balanceReason })}>Credit Balance</Button>
            </div>
          ) : <div className="mt-4 text-sm text-slate-500">Select a user from the table to view details.</div>}
        </div>
      </div>
    </div>
  );
}
