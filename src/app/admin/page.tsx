'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default function AdminPortalPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);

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
    const loadAdmin = async () => {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user?.id;
      const userEmail = data.session?.user?.email;

      if (!userId || !userEmail) {
        router.replace('/admin/login');
        return;
      }

      const isAdmin = await hasAdminAccess(userId);
      if (!isAdmin) {
        await supabase.auth.signOut();
        router.replace('/admin/login');
        return;
      }

      setEmail(userEmail);
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading admin portal...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light-clay/30">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
          <div className="mb-8">
            <span className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block">Dashboard</span>
            <h2 className="text-charcoal text-xl font-medium mb-1">Admin Portal</h2>
            <p className="text-charcoal/60 text-sm">{email}</p>
          </div>

          <button type="button" className="btn-secondary w-full mb-8" onClick={handleSignOut}>
            Sign out
          </button>

          <nav className="space-y-2 border-b border-light-clay pb-8">
            <Link href="/admin/projects" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Projects
            </Link>
            <Link href="/admin/services" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Services
            </Link>
            <Link href="/admin/properties" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Properties
            </Link>
            <Link href="/admin/amenities" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Amenities
            </Link>
            <Link href="/admin/team" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Team
            </Link>
            <Link href="/admin/leads" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Leads
            </Link>
            <Link href="/admin/blog" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Blog Posts
            </Link>
          </nav>

          <nav className="space-y-2 mt-8">
            <div className="px-4 py-2 text-charcoal/60 text-xs font-medium tracking-wider uppercase">CMS</div>
            <Link href="/admin/cms/landing-page" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Landing Page
            </Link>
            <Link href="/admin/cms/about" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              About Page
            </Link>
            <Link href="/admin/cms/management" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Management Home
            </Link>
            <Link href="/admin/cms/services" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Services Page
            </Link>
            <Link href="/admin/cms/projects" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Projects Page
            </Link>
            <Link href="/admin/cms/blog" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Blog Page
            </Link>
            <Link href="/admin/cms/properties-contact" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
              Properties Contact
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 px-8 py-16">
          <div className="container-custom">
            <div>
              <h2 className="text-charcoal text-3xl mb-2">Dashboard</h2>
              <p className="text-charcoal/60 mb-8">Select a management option from the sidebar to get started.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              <div className="bg-white p-6 shadow-md rounded">
                <p className="text-charcoal/60 text-sm mb-2">System Status</p>
                <p className="text-charcoal text-2xl font-light">Active</p>
              </div>
              <div className="bg-white p-6 shadow-md rounded">
                <p className="text-charcoal/60 text-sm mb-2">Admin Access</p>
                <p className="text-charcoal text-2xl font-light">Granted</p>
              </div>
              <div className="bg-white p-6 shadow-md rounded">
                <p className="text-charcoal/60 text-sm mb-2">Last Updated</p>
                <p className="text-charcoal text-2xl font-light">Just Now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
