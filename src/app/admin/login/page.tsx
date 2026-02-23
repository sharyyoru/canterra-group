'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const hasAdminAccess = async (userId: string) => {
    const { data: userRow, error: userError } = await supabase
      .from('users')
      .select('id, is_active')
      .eq('id', userId)
      .maybeSingle();

    if (userError || !userRow?.is_active) {
      return false;
    }

    const { data: roleRows, error: roleError } = await supabase
      .from('user_roles')
      .select('id, roles!inner(name)')
      .eq('user_id', userId)
      .eq('roles.name', 'admin');

    if (roleError) {
      return false;
    }

    return Array.isArray(roleRows) && roleRows.length > 0;
  };

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user?.id;
      if (!userId) return;

      const isAdmin = await hasAdminAccess(userId);
      if (isAdmin) {
        router.replace('/admin');
      }
    };

    checkSession();
  }, [router]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError || !data.user?.id) {
      setIsLoading(false);
      setError(signInError?.message || 'Unable to sign in.');
      return;
    }

    const isAdmin = await hasAdminAccess(data.user.id);
    if (!isAdmin) {
      await supabase.auth.signOut();
      setIsLoading(false);
      setError('Your account does not have admin access.');
      return;
    }

    setIsLoading(false);
    router.replace('/admin');
  };

  return (
    <main className="min-h-screen bg-charcoal flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md bg-white shadow-xl p-8">
        <div className="mb-8">
          <span className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block">Admin Portal</span>
          <h1 className="text-charcoal text-3xl mb-2">Sign in</h1>
          <p className="text-charcoal/60">Use your admin credentials to access the portal.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm text-charcoal/70 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full px-4 py-3 bg-light-clay/20 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
              placeholder="admin@canterra.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-charcoal/70 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full px-4 py-3 bg-light-clay/20 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
              placeholder="••••••••"
              required
            />
          </div>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button type="submit" className="btn-primary w-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  );
}
