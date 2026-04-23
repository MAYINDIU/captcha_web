import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { Select } from '@/components/ui/select';

export default function CaptchaTasksPage() {
  const [form, setForm] = useState({ title: 'Demo Captcha', description: 'Solve the demo task', reward: '5', status: 'active', instructions: 'Type ABC123', expected_answer: 'ABC123' });
  const createTask = useMutation({ mutationFn: adminApi.createCaptchaTask });

  return (
    <div>
      <PageHeader title="Captcha Tasks" subtitle="Create and manage earning captcha tasks." />
      <Card className="max-w-3xl p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="mb-2 block text-sm font-medium">Title</label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Reward</label><Input type="number" value={form.reward} onChange={(e) => setForm({ ...form, reward: e.target.value })} /></div>
          <div className="md:col-span-2"><label className="mb-2 block text-sm font-medium">Description</label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div><label className="mb-2 block text-sm font-medium">Status</label><Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="active">Active</option><option value="inactive">Inactive</option></Select></div>
          <div><label className="mb-2 block text-sm font-medium">Expected Answer</label><Input value={form.expected_answer} onChange={(e) => setForm({ ...form, expected_answer: e.target.value })} /></div>
          <div className="md:col-span-2"><label className="mb-2 block text-sm font-medium">Instructions</label><Input value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} /></div>
        </div>
        <div className="mt-6"><Button onClick={() => createTask.mutate({ ...form, reward: Number(form.reward) })}>{createTask.isPending ? 'Creating...' : 'Create Task'}</Button></div>
      </Card>
    </div>
  );
}
