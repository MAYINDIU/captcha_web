import { api } from '@/api/client';

export const adminApi = {
  listUsers: async () => (await api.get('/api/admin/users')).data,
  updateUserStatus: async (userId: number, status: string) =>
    (await api.patch(`/api/admin/users/${userId}/status`, { status }, { headers: { 'Content-Type': 'application/json' } })).data,
  adjustUserBalance: async (userId: number, payload: { action: string; amount: number; reason: string }) =>
    (await api.post(`/api/admin/users/${userId}/balance-adjustments`, payload, { headers: { 'Content-Type': 'application/json' } })).data,
  updateCaptchaSettings: async (userId: number, payload: { captcha_access_enabled: boolean; captcha_limit_per_day: number }) =>
    (await api.patch(`/api/users/${userId}/captcha-settings`, payload, { headers: { 'Content-Type': 'application/json' } })).data,
  listWithdrawals: async () => (await api.get('/api/admin/withdrawals')).data,
  approveWithdrawal: async (id: number, notes: string) => (await api.post(`/api/admin/withdrawals/${id}/approve`, { notes }, { headers: { 'Content-Type': 'application/json' } })).data,
  rejectWithdrawal: async (id: number, notes: string) => (await api.post(`/api/admin/withdrawals/${id}/reject`, { notes }, { headers: { 'Content-Type': 'application/json' } })).data,
  markWithdrawalPaid: async (id: number, notes: string) => (await api.post(`/api/admin/withdrawals/${id}/paid`, { notes }, { headers: { 'Content-Type': 'application/json' } })).data,
  listVerificationRequests: async () => (await api.get('/api/verification-requests')).data,
  reviewVerification: async (id: number, payload: { status: string; notes: string }) =>
    (await api.put(`/api/verification-requests/${id}`, payload, { headers: { 'Content-Type': 'application/json' } })).data,
  createCaptchaTask: async (payload: any) => (await api.post('/api/captcha-tasks', payload, { headers: { 'Content-Type': 'application/json' } })).data,
  listConversations: async () => (await api.get('/api/chats/conversations')).data,
  getChatHistory: async () => (await api.get('/api/chats/history')).data,
  sendAdminReply: async (payload: { user_id: number; message: string }) => (await api.post('/api/chats', payload, { headers: { 'Content-Type': 'application/json' } })).data,
  markChatsSeen: async () => (await api.patch('/api/chats/seen', {}, { headers: { 'Content-Type': 'application/json' } })).data,
  listTransactions: async () => (await api.get('/api/transactions')).data,
  showTransaction: async (id: number) => (await api.get(`/api/transactions/${id}`)).data,
  createTransaction: async (payload: any) => (await api.post('/api/transactions', payload, { headers: { 'Content-Type': 'application/json' } })).data,
  listContent: async () => (await api.get('/api/admin/content-management')).data,
  createContent: async (payload: any) => (await api.post('/api/content-management', payload, { headers: { 'Content-Type': 'application/json' } })).data,
  updateContent: async (id: number, payload: any) => (await api.patch(`/api/admin/content-management/${id}`, payload, { headers: { 'Content-Type': 'application/json' } })).data,
  listNotifications: async () => (await api.get('/api/notifications')).data,
  unreadNotifications: async () => (await api.get('/api/notifications/unread')).data,
  markNotificationRead: async (id: number) => (await api.patch(`/api/notifications/${id}/read`)).data,
  markAllNotificationsRead: async () => (await api.patch('/api/notifications/read-all')).data,
};
