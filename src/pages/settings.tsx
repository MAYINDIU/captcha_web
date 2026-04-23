import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page-header';

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" subtitle="Project settings and environment notes." />
      <Card className="max-w-3xl p-6">
        <div className="text-sm leading-7 text-slate-600">
          This starter includes authentication, protected routes, Axios with bearer token injection, and TanStack Query data fetching.
          Update the base URL in <code className="rounded bg-slate-100 px-1 py-0.5">.env.example</code> and replace placeholder fields with your real API response mapping if your backend shape differs.
        </div>
      </Card>
    </div>
  );
}
