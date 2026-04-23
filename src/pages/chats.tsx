import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { apiData, formatDate } from '@/lib/utils';

export default function ChatsPage() {
  const qc = useQueryClient();
  const conversationsQ = useQuery({ queryKey: ['conversations'], queryFn: adminApi.listConversations });
  const historyQ = useQuery({ queryKey: ['chat-history'], queryFn: adminApi.getChatHistory });
  const conversations = apiData<any[]>(conversationsQ.data, []);
  const history = apiData<any[]>(historyQ.data, []);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [message, setMessage] = useState('We are reviewing your request.');

  useEffect(() => {
    if (!selectedUserId && conversations.length) setSelectedUserId(Number(conversations[0].user_id || conversations[0].id));
  }, [conversations, selectedUserId]);

  const sendReply = useMutation({ mutationFn: adminApi.sendAdminReply, onSuccess: async () => { setMessage(''); await qc.invalidateQueries({ queryKey: ['chat-history'] }); } });
  const visibleMessages = useMemo(() => history.filter((msg: any) => !selectedUserId || Number(msg.user_id) === selectedUserId), [history, selectedUserId]);

  return (
    <div>
      <PageHeader title="Chats" subtitle="Monitor user support conversations and send admin replies." />
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-4"><Input placeholder="Search conversation..." /></div>
          <div className="max-h-[620px] overflow-auto p-3 scrollbar-thin">
            {conversations.map((item: any) => (
              <button key={item.id || item.user_id} onClick={() => setSelectedUserId(Number(item.user_id || item.id))} className={`mb-2 w-full rounded-2xl border p-4 text-left ${selectedUserId === Number(item.user_id || item.id) ? 'border-brand-500 bg-brand-50' : 'border-slate-100 hover:bg-slate-50'}`}>
                <div className="font-semibold text-slate-800">{item.name || `User #${item.user_id || item.id}`}</div>
                <div className="mt-1 line-clamp-1 text-xs text-slate-500">{item.subject || item.message || 'Conversation'}</div>
              </button>
            ))}
          </div>
        </Card>
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <div className="font-semibold text-slate-900">Conversation</div>
            <div className="text-sm text-slate-500">Admin support thread</div>
          </div>
          <div className="flex h-[620px] flex-col">
            <div className="flex-1 space-y-4 overflow-auto bg-slate-50 p-5 scrollbar-thin">
              {visibleMessages.map((msg: any, idx: number) => {
                const admin = String(msg.sender_type || '').toLowerCase().includes('admin');
                return <div key={msg.id || idx} className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-sm ${admin ? 'ml-auto bg-brand-600 text-white' : 'bg-white text-slate-800'}`}><div>{msg.message || 'Message'}</div><div className={`mt-2 text-[11px] ${admin ? 'text-white/70' : 'text-slate-400'}`}>{formatDate(msg.created_at)}</div></div>;
              })}
              {!visibleMessages.length ? <div className="text-sm text-slate-500">No messages yet.</div> : null}
            </div>
            <div className="border-t border-slate-100 p-4">
              <div className="flex gap-3"><Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a reply..." /><Button onClick={() => selectedUserId && sendReply.mutate({ user_id: selectedUserId, message })}>Send</Button></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
