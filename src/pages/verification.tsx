import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { PageHeader } from '@/components/ui/page-header';
import { StatusChip } from '@/components/ui/status-chip';
import { TableShell } from '@/components/ui/table-shell';
import { apiData, formatDate } from '@/lib/utils';

export default function VerificationPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['verification-requests'], queryFn: adminApi.listVerificationRequests });
  const list = apiData<any[]>(data, []);
  const review = useMutation({ mutationFn: ({ id, status }: { id: number; status: string }) => adminApi.reviewVerification(id, { status, notes: `${status} by admin` }), onSuccess: () => qc.invalidateQueries({ queryKey: ['verification-requests'] }) });

  return (
    <div>
      <PageHeader title="Verification Requests" subtitle="Review submitted KYC and identity documents." />
      <TableShell title="Verification Queue">
        {isLoading ? <div className="p-5 text-sm text-slate-500">Loading requests...</div> : (
          <DataTable columns={['ID', 'User', 'Full Name', 'Document Type', 'Document No.', 'Status', 'Submitted', 'Actions']} rows={list.map((item: any) => (
            <tr key={item.id}>
              <td className="px-5 py-4">#{item.id}</td>
              <td className="px-5 py-4">{item.user?.name || item.user_id || '-'}</td>
              <td className="px-5 py-4">{item.full_name || '-'}</td>
              <td className="px-5 py-4">{item.document_type || '-'}</td>
              <td className="px-5 py-4">{item.document_number || '-'}</td>
              <td className="px-5 py-4"><StatusChip status={item.status} /></td>
              <td className="px-5 py-4">{formatDate(item.created_at)}</td>
              <td className="px-5 py-4"><div className="flex gap-2"><Button variant="success" className="px-3 py-2 text-xs" onClick={() => review.mutate({ id: item.id, status: 'approved' })}>Approve</Button><Button variant="danger" className="px-3 py-2 text-xs" onClick={() => review.mutate({ id: item.id, status: 'rejected' })}>Reject</Button></div></td>
            </tr>
          ))} />
        )}
      </TableShell>
    </div>
  );
}
