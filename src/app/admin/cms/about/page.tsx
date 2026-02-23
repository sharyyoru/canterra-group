'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getAboutPageAdmin, updateAboutPage, type CMSAboutPage } from '@/lib/cms';

export default function CMSAboutPagePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [aboutPage, setAboutPage] = useState<CMSAboutPage | null>(null);
  const [formData, setFormData] = useState<Partial<CMSAboutPage>>({});
  const [activeTab, setActiveTab] = useState('hero');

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

      // Load about page content
      const page = await getAboutPageAdmin();
      if (page) {
        setAboutPage(page);
        setFormData(page);
      }

      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const updated = await updateAboutPage(formData);

      if (updated) {
        setAboutPage(updated);
        alert('About page updated successfully!');
      } else {
        alert('Failed to update about page');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('An error occurred while saving');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const tabs = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'story', label: 'Our Story' },
    { id: 'mission', label: 'Mission & Values' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'why', label: 'Why Us' },
  ];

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
          <Link href="/admin/cms/about" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 md:p-12">
          <div className="mb-12">
            <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-6 block hover:text-orange/80 w-fit">
              ← Back to Dashboard
            </Link>
            <h1 className="text-charcoal text-4xl font-bold mb-2">About Page CMS</h1>
            <p className="text-charcoal/60">Manage your about page content and sections</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-orange text-white'
                    : 'bg-light-clay/30 text-charcoal hover:bg-light-clay/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSave} className="space-y-8">
            {/* Hero Section */}
            {activeTab === 'hero' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Hero Section</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                    <input
                      type="text"
                      name="hero_title"
                      value={formData.hero_title || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                    <input
                      type="text"
                      name="hero_title_ar"
                      value={formData.hero_title_ar || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Subtitle (EN)</label>
                    <textarea
                      name="hero_subtitle"
                      value={formData.hero_subtitle || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                    <textarea
                      name="hero_subtitle_ar"
                      value={formData.hero_subtitle_ar || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Our Story Section */}
            {activeTab === 'story' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Our Story Section</h2>
                
                <div className="space-y-6">

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-charcoal font-medium mb-2">Section Title (EN)</label>
                <input
                  type="text"
                  name="story_title"
                  value={formData.story_title || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                />
              </div>
              <div>
                <label className="block text-charcoal font-medium mb-2">Section Title (Arabic)</label>
                <input
                  type="text"
                  name="story_title_ar"
                  value={formData.story_title_ar || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-charcoal font-medium mb-2">Heading (EN)</label>
                <input
                  type="text"
                  name="story_heading"
                  value={formData.story_heading || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                />
              </div>
              <div>
                <label className="block text-charcoal font-medium mb-2">Heading (Arabic)</label>
                <input
                  type="text"
                  name="story_heading_ar"
                  value={formData.story_heading_ar || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  dir="rtl"
                />
              </div>
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 1 (EN)</label>
              <textarea
                name="story_paragraph_1"
                value={formData.story_paragraph_1 || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 1 (Arabic)</label>
              <textarea
                name="story_paragraph_1_ar"
                value={formData.story_paragraph_1_ar || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                dir="rtl"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 2 (EN)</label>
              <textarea
                name="story_paragraph_2"
                value={formData.story_paragraph_2 || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 2 (Arabic)</label>
              <textarea
                name="story_paragraph_2_ar"
                value={formData.story_paragraph_2_ar || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                dir="rtl"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 3 (EN)</label>
              <textarea
                name="story_paragraph_3"
                value={formData.story_paragraph_3 || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Paragraph 3 (Arabic)</label>
              <textarea
                name="story_paragraph_3_ar"
                value={formData.story_paragraph_3_ar || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                dir="rtl"
              />
            </div>
                </div>
              </section>
            )}

            {/* Mission & Values Section */}
            {activeTab === 'mission' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Mission & Values</h2>
                
                <div className="space-y-6">

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                <input
                  type="text"
                  name="mission_title"
                  value={formData.mission_title || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                />
              </div>
              <div>
                <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                <input
                  type="text"
                  name="mission_title_ar"
                  value={formData.mission_title_ar || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-charcoal font-medium mb-2">Subtitle (EN)</label>
                <input
                  type="text"
                  name="mission_subtitle"
                  value={formData.mission_subtitle || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                />
              </div>
              <div>
                <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                <input
                  type="text"
                  name="mission_subtitle_ar"
                  value={formData.mission_subtitle_ar || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  dir="rtl"
                />
              </div>
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Description (EN)</label>
              <textarea
                name="mission_description"
                value={formData.mission_description || ''}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
              />
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
              <textarea
                name="mission_description_ar"
                value={formData.mission_description_ar || ''}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                dir="rtl"
              />
            </div>
                </div>
              </section>
            )}

            {/* Expertise Section */}
            {activeTab === 'expertise' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Expertise Section</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                      <input
                        type="text"
                        name="expertise_title"
                        value={formData.expertise_title || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                      <input
                        type="text"
                        name="expertise_title_ar"
                        value={formData.expertise_title_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Subtitle (EN)</label>
                      <input
                        type="text"
                        name="expertise_subtitle"
                        value={formData.expertise_subtitle || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                      <input
                        type="text"
                        name="expertise_subtitle_ar"
                        value={formData.expertise_subtitle_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Why Choose Us Section */}
            {activeTab === 'why' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Why Choose Us Section</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                      <input
                        type="text"
                        name="why_title"
                        value={formData.why_title || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                      <input
                        type="text"
                        name="why_title_ar"
                        value={formData.why_title_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Subtitle (EN)</label>
                      <input
                        type="text"
                        name="why_subtitle"
                        value={formData.why_subtitle || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                      <input
                        type="text"
                        name="why_subtitle_ar"
                        value={formData.why_subtitle_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Save Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSaving}
                className="px-8 py-3 bg-orange hover:bg-orange/90 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => setFormData(aboutPage || {})}
                className="px-8 py-3 bg-charcoal hover:bg-charcoal/80 text-white font-medium rounded"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
