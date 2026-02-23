'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getBlogPageCMS, updateBlogPageCMS } from '@/lib/cms';
import type { CMSBlogPage } from '@/lib/cms';

export default function BlogPageCMSPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [content, setContent] = useState<Partial<CMSBlogPage>>({});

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

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  useEffect(() => {
    const loadAdmin = async () => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user?.id;
      const userEmail = session.session?.user?.email;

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
      await loadContent();
    };

    loadAdmin();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const data = await getBlogPageCMS();
    if (data) {
      setContent(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);

    const success = await updateBlogPageCMS(content);
    
    if (success) {
      setMessage({ type: 'success', text: 'Blog page content updated successfully!' });
    } else {
      setMessage({ type: 'error', text: 'Failed to update blog page content' });
    }

    setSaving(false);
  };

  const handleChange = (field: keyof CMSBlogPage, value: string) => {
    setContent({ ...content, [field]: value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <div className="text-charcoal">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-light-clay/30 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block hover:text-orange/80">
            ← Dashboard
          </Link>
          <h2 className="text-charcoal text-xl font-medium mb-1">CMS</h2>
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
          <Link href="/admin/cms/blog" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
            Blog Page
          </Link>
          <Link href="/admin/cms/properties-contact" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Properties Contact
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 md:p-12">
          <div className="mb-12">
            <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-6 block hover:text-orange/80 w-fit">
              ← Back to Dashboard
            </Link>
            <h1 className="text-charcoal text-4xl font-bold mb-2">Blog Page CMS</h1>
            <p className="text-charcoal/60">Manage the content for the Blog listing page hero section</p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {message.text}
            </div>
          )}

          {/* Form */}
          <div className="bg-white border border-light-clay rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-charcoal mb-6">Hero Section</h2>

            <div className="space-y-6">
              {/* Hero Badge */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Badge Text (English)
                  </label>
                  <input
                    type="text"
                    value={content.hero_badge || ''}
                    onChange={(e) => handleChange('hero_badge', e.target.value)}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                    placeholder="Insights"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Badge Text (Arabic)</label>
                  <input
                    type="text"
                    value={content.hero_badge_ar || ''}
                    onChange={(e) => handleChange('hero_badge_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                    placeholder="رؤى"
                    dir="rtl"
                  />
                </div>
              </div>

              {/* Hero Title */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Title (English)
                  </label>
                  <input
                    type="text"
                    value={content.hero_title || ''}
                    onChange={(e) => handleChange('hero_title', e.target.value)}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent"
                    placeholder="Industry Knowledge & Expertise"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    value={content.hero_title_ar || ''}
                    onChange={(e) => handleChange('hero_title_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent text-right"
                    placeholder="المعرفة والخبرة في الصناعة"
                    dir="rtl"
                  />
                </div>
              </div>

              {/* Hero Description */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Description (English)
                  </label>
                  <textarea
                    value={content.hero_description || ''}
                    onChange={(e) => handleChange('hero_description', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none"
                    placeholder="Stay informed with the latest insights..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Description (Arabic)</label>
                  <textarea
                    value={content.hero_description_ar || ''}
                    onChange={(e) => handleChange('hero_description_ar', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded-lg focus:ring-2 focus:ring-orange focus:border-transparent resize-none text-right"
                    placeholder="ابق على اطلاع بأحدث الرؤى..."
                    dir="rtl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
