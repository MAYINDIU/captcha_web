import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';
import { StatusChip } from '@/components/ui/status-chip';
import { Card } from '@/components/ui/card';
import { apiData, formatDate } from '@/lib/utils';

export default function NotificationsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['notifications'], queryFn: adminApi.listNotifications });
  const { data: unreadData } = useQuery({ queryKey: ['notifications-unread'], queryFn: adminApi.unreadNotifications });
  const notifications = apiData<any[]>(data, []);
  const unread = apiData<any[]>(unreadData, []);
  const markRead = useMutation({ mutationFn: adminApi.markNotificationRead, onSuccess: () => { qc.invalidateQueries({ queryKey: ['notifications'] }); qc.invalidateQueries({ queryKey: ['notifications-unread'] }); } });
  const markAll = useMutation({ mutationFn: adminApi.markAllNotificationsRead, onSuccess: () => { qc.invalidateQueries({ queryKey: ['notifications'] }); qc.invalidateQueries({ queryKey: ['notifications-unread'] }); } });

  return (
    <div>
      <PageHeader title="Notifications" subtitle="Monitor unread events and mark them as reviewed." action={<Button variant="secondary" onClick={() => markAll.mutate()}>Mark all read</Button>} />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card className="p-5"><div className="text-sm text-slate-500">Total Notifications</div><div className="mt-2 text-2xl font-bold">{notifications.length}</div></Card>
        <Card className="p-5"><div className="text-sm text-slate-500">Unread</div><div className="mt-2 text-2xl font-bold">{unread.length}</div></Card>
        <Card className="p-5"><div className="text-sm text-slate-500">Read</div><div className="mt-2 text-2xl font-bold">{Math.max(notifications.length - unread.length, 0)}</div></Card>
      </div>
      <div className="space-y-4">
        {isLoading ? <Card className="p-5">Loading notifications...</Card> : notifications.map((item: any) => (
          <Card key={item.id} className="p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-semibold text-slate-900">{item.title || item.message || `Notification #${item.id}`}</div>
                <div className="mt-1 text-sm text-slate-500">{item.message || 'System notification'} • {formatDate(item.created_at)}</div>
              </div>
              <div className="flex items-center gap-3"><StatusChip status={item.read_at ? 'read' : 'unread'} />{!item.read_at ? <Button variant="secondary" onClick={() => markRead.mutate(item.id)}>Mark read</Button> : null}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
