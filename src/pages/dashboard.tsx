import { useQueries } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { PageHeader } from '@/components/ui/page-header';
import { Card } from '@/components/ui/card';
import { currency, formatDate, apiData } from '@/lib/utils';
import { Bell, FileCheck2, Users, Wallet } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Pie, PieChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function DashboardPage() {
  const [usersQ, withdrawalsQ, verificationQ, transactionsQ, contentQ, notificationsQ] = useQueries({
    queries: [
      { queryKey: ['admin-users'], queryFn: adminApi.listUsers },
      { queryKey: ['withdrawals'], queryFn: adminApi.listWithdrawals },
      { queryKey: ['verification-requests'], queryFn: adminApi.listVerificationRequests },
      { queryKey: ['transactions'], queryFn: adminApi.listTransactions },
      { queryKey: ['content-admin'], queryFn: adminApi.listContent },
      { queryKey: ['notifications'], queryFn: adminApi.listNotifications },
    ],
  });

  const users = apiData<any[]>(usersQ.data, []);
  const withdrawals = apiData<any[]>(withdrawalsQ.data, []);
  const verifications = apiData<any[]>(verificationQ.data, []);
  const transactions = apiData<any[]>(transactionsQ.data, []);
  const content = apiData<any[]>(contentQ.data, []);
  const notifications = apiData<any[]>(notificationsQ.data, []);

  const chartData = [
    { name: 'Mon', value: 1200 },
    { name: 'Tue', value: 1600 },
    { name: 'Wed', value: 1400 },
    { name: 'Thu', value: 2200 },
    { name: 'Fri', value: 1900 },
    { name: 'Sat', value: 2800 },
    { name: 'Sun', value: 3300 },
  ];

  const pieData = [
    { name: 'Approved', value: withdrawals.filter((w) => (w.status || '').toLowerCase() === 'approved').length || 1, color: '#3556f3' },
    { name: 'Pending', value: withdrawals.filter((w) => (w.status || '').toLowerCase() === 'pending').length || 1, color: '#10b981' },
    { name: 'Rejected', value: withdrawals.filter((w) => (w.status || '').toLowerCase() === 'rejected').length || 1, color: '#f59e0b' },
  ];

  const totalBalance = users.reduce((sum, item) => sum + Number(item.wallet_balance ?? item.balance ?? 0), 0);
  const totalWithdrawal = withdrawals.reduce((sum, item) => sum + Number(item.amount ?? 0), 0);

  return (
    <div>
      <PageHeader title="Dashboard Overview" subtitle="Welcome back. Here's what's happening across the platform today." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { title: 'Total Users', value: users.length, icon: Users, hint: 'Registered accounts' },
          { title: 'Total Balance', value: currency(totalBalance), icon: Wallet, hint: 'Combined wallet balances' },
          { title: 'Total Withdrawn', value: currency(totalWithdrawal), icon: Wallet, hint: 'All withdrawal requests' },
          { title: 'Pending Verifications', value: verifications.filter((v) => (v.status || '').toLowerCase() === 'pending').length, icon: FileCheck2, hint: 'Awaiting admin review' },
        ].map(({ title, value, icon: Icon, hint }) => (
          <Card key={title} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-medium text-slate-500">{title}</div>
                <div className="mt-3 text-3xl font-bold text-slate-900">{value}</div>
                <div className="mt-2 text-xs text-slate-400">{hint}</div>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon size={22} /></div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">User Growth</h3><span className="text-xs text-slate-400">This week</span></div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs><linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3556f3" stopOpacity={0.35}/><stop offset="95%" stopColor="#3556f3" stopOpacity={0.02}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#3556f3" fillOpacity={1} fill="url(#colorUv)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <div className="mb-4 font-semibold">Withdrawal Status Mix</div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-6">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} innerRadius={60} outerRadius={95} paddingAngle={4} dataKey="value">
                    {pieData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <div>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.value} records</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">Recent Withdrawals</h3></div>
          <div className="space-y-3">
            {withdrawals.slice(0, 5).map((item: any) => (
              <div key={item.id} className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
                <div>
                  <div className="font-medium text-slate-800">{item.user?.name || `User #${item.user_id || item.id}`}</div>
                  <div className="text-xs text-slate-500">{item.method || 'Method'} • {formatDate(item.created_at)}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{currency(item.amount)}</div>
                  <div className="text-xs capitalize text-slate-500">{item.status || 'pending'}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">Notifications</h3><Bell size={18} className="text-brand-600" /></div>
          <div className="space-y-3">
            {notifications.slice(0, 6).map((item: any) => (
              <div key={item.id} className="rounded-2xl border border-slate-100 px-4 py-3">
                <div className="font-medium text-slate-800">{item.title || item.message || `Notification #${item.id}`}</div>
                <div className="mt-1 text-xs text-slate-500">{item.message || item.status || 'System update'} • {formatDate(item.created_at)}</div>
              </div>
            ))}
            {!notifications.length ? <div className="text-sm text-slate-500">No notifications available.</div> : null}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Transactions', value: transactions.length },
          { label: 'Content Items', value: content.length },
          { label: 'Verification Queue', value: verifications.length },
        ].map((item) => (
          <Card key={item.label} className="p-5">
            <div className="text-sm text-slate-500">{item.label}</div>
            <div className="mt-3 text-2xl font-bold">{item.value}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
