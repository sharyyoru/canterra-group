'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getProjectsPageAdmin, updateProjectsPage } from '@/lib/cms';
import type { CMSProjectsPage } from '@/lib/cms';

export default function CMSProjectsPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<CMSProjectsPage | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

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
      loadData();
    };

    loadAdmin();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await getProjectsPageAdmin();
      if (result) {
        setData(result);
      } else {
        // Initialize with defaults if no data exists
        setData({
          id: '',
          hero_label: 'Our Portfolio',
          hero_label_ar: 'محفظتنا',
          hero_title: 'Architectural Excellence in Management',
          hero_title_ar: 'التميز المعماري في الإدارة',
          hero_subtitle: 'Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.',
          hero_subtitle_ar: 'تمثل كل عقار في محفظتنا التزامنا بالجودة والرعاية والخدمة الاستثنائية. استكشف مجموعتنا المتنوعة من العقارات المدارة.',
          stat1_value: '2.5M+',
          stat1_value_ar: '2.5M+',
          stat1_label: 'Square Feet Managed',
          stat1_label_ar: 'قدم مربع مُدار',
          stat2_value: '150+',
          stat2_value_ar: '150+',
          stat2_label: 'Properties',
          stat2_label_ar: 'عقارات',
          stat3_value: '5,000+',
          stat3_value_ar: '5,000+',
          stat3_label: 'Tenants Served',
          stat3_label_ar: 'مستأجرون',
          stat4_value: '98%',
          stat4_value_ar: '98%',
          stat4_label: 'Occupancy Rate',
          stat4_label_ar: 'معدل الإشغال',
          status: 'published',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Error loading projects page:', error);
      setMessage({ type: 'error', text: 'Failed to load projects page data' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof CMSProjectsPage, value: any) => {
    if (!data) return;
    setData({ ...data, [field]: value });
  };

  const handleSave = async () => {
    if (!data) return;

    try {
      setSaving(true);
      setMessage(null);

      const result = await updateProjectsPage(data);

      if (result) {
        setMessage({ type: 'success', text: 'Projects page updated successfully!' });
        setData(result);
      } else {
        setMessage({ type: 'error', text: 'Failed to update projects page' });
      }
    } catch (error) {
      console.error('Error saving projects page:', error);
      setMessage({ type: 'error', text: 'An error occurred while saving' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <div className="text-charcoal">Loading...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <div className="text-red-600">Failed to load projects page data</div>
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
          <Link href="/admin/cms/projects" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 md:p-12">
          <div className="mb-12">
            <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-6 block hover:text-orange/80 w-fit">
              ← Back to Dashboard
            </Link>
            <h1 className="text-charcoal text-4xl font-bold mb-2">Projects Page CMS</h1>
            <p className="text-charcoal/60">Manage the content for the Projects page</p>
          </div>

          {/* Message */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Hero Section */}
          <div className="bg-white border border-[#E8D4C4] rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#2C2C2C] mb-6">Hero Section</h2>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Label (English)
                </label>
                <input
                  type="text"
                  value={data.hero_label || ''}
                  onChange={(e) => handleChange('hero_label', e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                  placeholder="Our Portfolio"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Label (Arabic)
                </label>
                <input
                  type="text"
                  value={data.hero_label_ar || ''}
                  onChange={(e) => handleChange('hero_label_ar', e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                  placeholder="محفظتنا"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Title (English)
                </label>
                <input
                  type="text"
                  value={data.hero_title || ''}
                  onChange={(e) => handleChange('hero_title', e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                  placeholder="Architectural Excellence in Management"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Title (Arabic)
                </label>
                <input
                  type="text"
                  value={data.hero_title_ar || ''}
                  onChange={(e) => handleChange('hero_title_ar', e.target.value)}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                  placeholder="التميز المعماري في الإدارة"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Subtitle (English)
                </label>
                <textarea
                  value={data.hero_subtitle || ''}
                  onChange={(e) => handleChange('hero_subtitle', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent resize-none"
                  placeholder="Each property in our portfolio represents..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                  Subtitle (Arabic)
                </label>
                <textarea
                  value={data.hero_subtitle_ar || ''}
                  onChange={(e) => handleChange('hero_subtitle_ar', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent resize-none text-right"
                  placeholder="تمثل كل عقار في محفظتنا..."
                  dir="rtl"
                />
              </div>
            </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="bg-white border border-[#E8D4C4] rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-[#2C2C2C] mb-6">Statistics Section</h2>

          <div className="space-y-8">
            {/* Stat 1 */}
            <div className="border-b border-[#E8D4C4] pb-6">
              <h3 className="text-sm font-medium text-[#2C2C2C] mb-4">Statistic 1</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (English)</label>
                  <input
                    type="text"
                    value={data.stat1_value || ''}
                    onChange={(e) => handleChange('stat1_value', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="2.5M+"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat1_value_ar || ''}
                    onChange={(e) => handleChange('stat1_value_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="2.5M+"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (English)</label>
                  <input
                    type="text"
                    value={data.stat1_label || ''}
                    onChange={(e) => handleChange('stat1_label', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="Square Feet Managed"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat1_label_ar || ''}
                    onChange={(e) => handleChange('stat1_label_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="قدم مربع مُدار"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="border-b border-[#E8D4C4] pb-6">
              <h3 className="text-sm font-medium text-[#2C2C2C] mb-4">Statistic 2</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (English)</label>
                  <input
                    type="text"
                    value={data.stat2_value || ''}
                    onChange={(e) => handleChange('stat2_value', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="150+"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat2_value_ar || ''}
                    onChange={(e) => handleChange('stat2_value_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="150+"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (English)</label>
                  <input
                    type="text"
                    value={data.stat2_label || ''}
                    onChange={(e) => handleChange('stat2_label', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="Properties"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat2_label_ar || ''}
                    onChange={(e) => handleChange('stat2_label_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="عقارات"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="border-b border-[#E8D4C4] pb-6">
              <h3 className="text-sm font-medium text-[#2C2C2C] mb-4">Statistic 3</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (English)</label>
                  <input
                    type="text"
                    value={data.stat3_value || ''}
                    onChange={(e) => handleChange('stat3_value', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="5,000+"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat3_value_ar || ''}
                    onChange={(e) => handleChange('stat3_value_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="5,000+"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (English)</label>
                  <input
                    type="text"
                    value={data.stat3_label || ''}
                    onChange={(e) => handleChange('stat3_label', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="Tenants Served"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat3_label_ar || ''}
                    onChange={(e) => handleChange('stat3_label_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="مستأجرون"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>

            {/* Stat 4 */}
            <div>
              <h3 className="text-sm font-medium text-[#2C2C2C] mb-4">Statistic 4</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (English)</label>
                  <input
                    type="text"
                    value={data.stat4_value || ''}
                    onChange={(e) => handleChange('stat4_value', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="98%"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Value (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat4_value_ar || ''}
                    onChange={(e) => handleChange('stat4_value_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="98%"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (English)</label>
                  <input
                    type="text"
                    value={data.stat4_label || ''}
                    onChange={(e) => handleChange('stat4_label', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
                    placeholder="Occupancy Rate"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#2C2C2C] mb-2">Label (Arabic)</label>
                  <input
                    type="text"
                    value={data.stat4_label_ar || ''}
                    onChange={(e) => handleChange('stat4_label_ar', e.target.value)}
                    className="w-full px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent text-right"
                    placeholder="معدل الإشغال"
                    dir="rtl"
                  />
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="bg-white border border-[#E8D4C4] rounded-lg p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Status</label>
              <select
                value={data.status}
                onChange={(e) => handleChange('status', e.target.value as 'draft' | 'published' | 'archived')}
                className="px-4 py-2 border border-[#E8D4C4] rounded-lg focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-[#FF6B35] text-white px-8 py-3 rounded-lg hover:bg-[#ff8c66] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
        </div>
      </div>
    </main>
  );
}
