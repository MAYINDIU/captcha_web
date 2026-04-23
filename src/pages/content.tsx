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
import { apiData, formatDate } from '@/lib/utils';

export default function ContentPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['content-admin'], queryFn: adminApi.listContent });
  const list = apiData<any[]>(data, []);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ key: 'homepage-banner-postman', title: 'Homepage Banner', content: 'Welcome to the platform', type: 'banner', status: 'published' });
  const createContent = useMutation({ mutationFn: adminApi.createContent, onSuccess: () => qc.invalidateQueries({ queryKey: ['content-admin'] }) });
  const updateContent = useMutation({ mutationFn: ({ id, payload }: any) => adminApi.updateContent(id, payload), onSuccess: () => qc.invalidateQueries({ queryKey: ['content-admin'] }) });

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <div>
        <PageHeader title="Content Management" subtitle="Create and update banners, pages, and platform copy." />
        <TableShell title="Content Library">
          {isLoading ? <div className="p-5 text-sm text-slate-500">Loading content...</div> : <DataTable columns={['ID', 'Key', 'Title', 'Type', 'Status', 'Updated', 'Action']} rows={list.map((item: any) => <tr key={item.id}><td className="px-5 py-4">#{item.id}</td><td className="px-5 py-4">{item.key || '-'}</td><td className="px-5 py-4">{item.title || '-'}</td><td className="px-5 py-4">{item.type || '-'}</td><td className="px-5 py-4"><StatusChip status={item.status} /></td><td className="px-5 py-4">{formatDate(item.updated_at)}</td><td className="px-5 py-4"><Button variant="secondary" className="px-3 py-2 text-xs" onClick={() => { setEditingId(item.id); setForm({ key: item.key || '', title: item.title || '', content: item.content || '', type: item.type || 'banner', status: item.status || 'draft' }); }}>Edit</Button></td></tr>)} />}
        </TableShell>
      </div>
      <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-soft">
        <div className="text-sm font-semibold text-slate-900">{editingId ? 'Edit Content' : 'Create Content'}</div>
        <div className="mt-4 space-y-4">
          <div><label className="mb-2 block text-sm font-medium">Key</label><Input value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Title</label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Content</label><Input value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Type</label><Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="banner">Banner</option><option value="page">Page</option></Select></div>
          <div><label className="mb-2 block text-sm font-medium">Status</label><Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="published">Published</option><option value="draft">Draft</option></Select></div>
          <Button className="w-full" onClick={() => editingId ? updateContent.mutate({ id: editingId, payload: { title: form.title, content: form.content, status: form.status } }) : createContent.mutate(form)}>{editingId ? 'Update Content' : 'Create Content'}</Button>
        </div>
      </div>
    </div>
  );
}
