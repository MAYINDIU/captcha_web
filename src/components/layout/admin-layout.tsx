import { Bell, Captions, CreditCard, FileCheck, FileText, LayoutDashboard, LogOut, Menu, MessageSquare, Settings, Users, Wallet } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/auth-context';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/withdrawals', label: 'Withdrawals', icon: Wallet },
  { to: '/verification', label: 'Verification', icon: FileCheck },
  { to: '/captcha-tasks', label: 'Captcha Tasks', icon: Captions },
  { to: '/chats', label: 'Chats', icon: MessageSquare },
  { to: '/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/content', label: 'Content', icon: FileText },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <div className="flex min-h-screen">
        <aside className={cn('fixed inset-y-0 left-0 z-40 w-72 transform bg-gradient-to-b from-[#111c3c] to-[#17244d] px-4 py-5 text-white transition md:static md:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
          <div className="mb-8 flex items-center gap-3 px-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 font-bold">EM</div>
            <div>
              <div className="text-base font-bold">Earning</div>
              <div className="text-sm text-slate-300">Management</div>
            </div>
          </div>
          <nav className="space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn('flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition', isActive ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/30' : 'text-slate-300 hover:bg-white/10 hover:text-white')
                }
                onClick={() => setOpen(false)}
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={async () => {
              await logout();
              navigate('/login');
            }}
            className="mt-6 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} /> Logout
          </button>
          <div className="mt-auto pt-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold">{user?.name || 'Admin User'}</div>
              <div className="text-xs text-slate-300">{user?.email || 'admin@example.com'}</div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col md:pl-0">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex items-center gap-4 px-4 py-4 md:px-8">
              <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 md:hidden" onClick={() => setOpen((v) => !v)}>
                <Menu size={18} />
              </button>
              <div className="max-w-md flex-1">
                <Input placeholder="Search users, withdrawals, transactions..." />
              </div>
              <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white">
                <Bell size={18} />
              </button>
              <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 md:block">
                <div className="text-sm font-semibold">{user?.name || 'Admin User'}</div>
                <div className="text-xs text-slate-500">Super Admin</div>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
