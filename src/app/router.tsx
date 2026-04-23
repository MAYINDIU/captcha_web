import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '@/features/auth/auth-context';
import LoginPage from '@/pages/login';
import DashboardPage from '@/pages/dashboard';
import UsersPage from '@/pages/users';
import WithdrawalsPage from '@/pages/withdrawals';
import VerificationPage from '@/pages/verification';
import CaptchaTasksPage from '@/pages/captcha-tasks';
import ChatsPage from '@/pages/chats';
import TransactionsPage from '@/pages/transactions';
import ContentPage from '@/pages/content';
import NotificationsPage from '@/pages/notifications';
import SettingsPage from '@/pages/settings';
import { AdminLayout } from '@/components/layout/admin-layout';

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { token, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center">Loading...</div>;
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="withdrawals" element={<WithdrawalsPage />} />
        <Route path="verification" element={<VerificationPage />} />
        <Route path="captcha-tasks" element={<CaptchaTasksPage />} />
        <Route path="chats" element={<ChatsPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="content" element={<ContentPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
