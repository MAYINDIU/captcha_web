import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/features/auth/auth-context';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ShieldCheck, TrendingUp, Wallet, Users, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

const schema = z.object({
  login: z.string().min(1, 'Login is required'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = {
  login: string;
  password: string;
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      login: 'admin@example.com',
      password: 'password',
    },
  });

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="hidden bg-gradient-to-br from-[#111c3c] via-[#1b2b5f] to-[#3556f3] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3 text-lg font-bold">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
            EM
          </div>
          Earning Management
        </div>

        <div>
          <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            Admin Dashboard
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-tight">
            Control earnings, users, payouts, and support from one clean admin workspace.
          </h1>

          <p className="mt-4 max-w-xl text-slate-200">
            Built for fast reviews, approval workflows, wallet operations, and content management.
          </p>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4">
            {[
              {
                icon: Users,
                title: 'User Management',
                copy: 'Review users, status, balances, and captcha access.',
              },
              {
                icon: Wallet,
                title: 'Withdrawal Ops',
                copy: 'Approve, reject, and mark payouts as paid.',
              },
              {
                icon: TrendingUp,
                title: 'Live Metrics',
                copy: 'Monitor earnings, task activity, and transactions.',
              },
              {
                icon: ShieldCheck,
                title: 'Verification',
                copy: 'Review ID requests and user support tickets.',
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div
                key={title}
                className="rounded-[24px] border border-white/10 bg-white/10 p-5 shadow-lg backdrop-blur"
              >
                <Icon className="mb-4" />
                <div className="font-semibold">{title}</div>
                <div className="mt-2 text-sm text-slate-200">{copy}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-sm text-slate-300">
          Use the admin credentials from your Postman collection or backend seed data.
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-6">
            <div className="text-3xl font-bold text-slate-900">Welcome back</div>
            <p className="mt-2 text-sm text-slate-500">
              Sign in to access the Earning Management admin dashboard.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={handleSubmit(async (values: FormValues) => {
              setError('');

              try {
                await login({
                  login: values.login,
                  password: values.password,
                });

                navigate('/');
              } catch (e: any) {
                setError(e?.response?.data?.message || 'Login failed');
              }
            })}
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Admin login
              </label>
              <Input {...register('login')} placeholder="admin@example.com" />
              {errors.login ? (
                <p className="mt-1 text-xs text-rose-500">{errors.login.message}</p>
              ) : null}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <Input 
                  type={showPassword ? 'text' : 'password'} 
                  {...register('password')}
                  placeholder="password" 
                  className="pr-11"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password ? (
                <p className="mt-1 text-xs text-rose-500">{errors.password.message}</p>
              ) : null}
            </div>

            {error ? (
              <div className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-600">
                {error}
              </div>
            ) : null}

            <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}