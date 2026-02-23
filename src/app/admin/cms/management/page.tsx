'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getManagementPageAdmin, updateManagementPage, type CMSManagementPage } from '@/lib/cms';

export default function CMSManagementPagePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [managementPage, setManagementPage] = useState<CMSManagementPage | null>(null);
  const [formData, setFormData] = useState<Partial<CMSManagementPage>>({});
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

      // Load management page content
      const page = await getManagementPageAdmin();
      if (page) {
        setManagementPage(page);
        setFormData(page);
      } else {
        // Initialize with defaults if no page exists
        const defaults: Partial<CMSManagementPage> = {
          hero_label: 'Management Division',
          hero_title: 'Comprehensive Property Management Solutions',
          hero_subtitle: 'We provide professional property management services tailored to your commercial and residential properties.',
          hero_cta_primary: 'Learn More',
          hero_cta_secondary: 'Contact Us',
          services_label: 'Our Services',
          services_title: 'Professional Property Management',
          services_description: 'From maintenance coordination to tenant relations and financial management, we handle all aspects of your property.',
          services_cta_text: 'View All Services',
          stat1_value: '500+',
          stat1_label: 'Properties Managed',
          stat2_value: '95%',
          stat2_label: 'Tenant Retention',
          stat3_value: '24/7',
          stat3_label: 'Support Available',
          stat4_value: '15+',
          stat4_label: 'Years Experience',
          portfolio_label: 'Featured Projects',
          portfolio_title: 'Our Portfolio',
          portfolio_link_text: 'View Projects',
          cta_title: 'Ready to Get Started?',
          cta_description: 'Contact our team today to discuss your property management needs.',
          cta_button_text: 'Get in Touch',
        };
        setFormData(defaults);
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
      const updated = await updateManagementPage(formData);

      if (updated) {
        setManagementPage(updated);
        alert('Management page updated successfully!');
      } else {
        alert('Failed to update management page');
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
    { id: 'services', label: 'Services' },
    { id: 'stats', label: 'Stats' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'cta', label: 'Call to Action' },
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
          <Link href="/admin/cms/about" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            About Page
          </Link>
          <Link href="/admin/cms/management" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
            <h1 className="text-charcoal text-4xl font-bold mb-2">Management Home CMS</h1>
            <p className="text-charcoal/60">Manage your management home page content and sections</p>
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
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (EN)</label>
                      <input
                        type="text"
                        name="hero_label"
                        value={formData.hero_label || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (Arabic)</label>
                      <input
                        type="text"
                        name="hero_label_ar"
                        value={formData.hero_label_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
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

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Primary CTA (EN)</label>
                      <input
                        type="text"
                        name="hero_cta_primary"
                        value={formData.hero_cta_primary || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Primary CTA (Arabic)</label>
                      <input
                        type="text"
                        name="hero_cta_primary_ar"
                        value={formData.hero_cta_primary_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Secondary CTA (EN)</label>
                      <input
                        type="text"
                        name="hero_cta_secondary"
                        value={formData.hero_cta_secondary || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Secondary CTA (Arabic)</label>
                      <input
                        type="text"
                        name="hero_cta_secondary_ar"
                        value={formData.hero_cta_secondary_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Services Section */}
            {activeTab === 'services' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Services Section</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (EN)</label>
                      <input
                        type="text"
                        name="services_label"
                        value={formData.services_label || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (Arabic)</label>
                      <input
                        type="text"
                        name="services_label_ar"
                        value={formData.services_label_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                      <input
                        type="text"
                        name="services_title"
                        value={formData.services_title || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                      <input
                        type="text"
                        name="services_title_ar"
                        value={formData.services_title_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (EN)</label>
                    <textarea
                      name="services_description"
                      value={formData.services_description || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
                    <textarea
                      name="services_description_ar"
                      value={formData.services_description_ar || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">CTA Text (EN)</label>
                      <input
                        type="text"
                        name="services_cta_text"
                        value={formData.services_cta_text || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">CTA Text (Arabic)</label>
                      <input
                        type="text"
                        name="services_cta_text_ar"
                        value={formData.services_cta_text_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Stats Section */}
            {activeTab === 'stats' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Stats Section</h2>
                
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((index) => (
                    <div key={`stat${index}`} className="grid grid-cols-2 gap-6 pb-6 border-b border-light-clay">
                      <div>
                        <label className="block text-charcoal font-medium mb-2">Stat {index} Value (EN)</label>
                        <input
                          type="text"
                          name={`stat${index}_value` as any}
                          value={(formData as any)[`stat${index}_value`] || ''}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        />
                      </div>
                      <div>
                        <label className="block text-charcoal font-medium mb-2">Stat {index} Value (Arabic)</label>
                        <input
                          type="text"
                          name={`stat${index}_value_ar` as any}
                          value={(formData as any)[`stat${index}_value_ar`] || ''}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                          dir="rtl"
                        />
                      </div>
                      <div>
                        <label className="block text-charcoal font-medium mb-2">Stat {index} Label (EN)</label>
                        <input
                          type="text"
                          name={`stat${index}_label` as any}
                          value={(formData as any)[`stat${index}_label`] || ''}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        />
                      </div>
                      <div>
                        <label className="block text-charcoal font-medium mb-2">Stat {index} Label (Arabic)</label>
                        <input
                          type="text"
                          name={`stat${index}_label_ar` as any}
                          value={(formData as any)[`stat${index}_label_ar`] || ''}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                          dir="rtl"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Portfolio Section */}
            {activeTab === 'portfolio' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Portfolio Section</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (EN)</label>
                      <input
                        type="text"
                        name="portfolio_label"
                        value={formData.portfolio_label || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Label (Arabic)</label>
                      <input
                        type="text"
                        name="portfolio_label_ar"
                        value={formData.portfolio_label_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                      <input
                        type="text"
                        name="portfolio_title"
                        value={formData.portfolio_title || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                      <input
                        type="text"
                        name="portfolio_title_ar"
                        value={formData.portfolio_title_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Link Text (EN)</label>
                      <input
                        type="text"
                        name="portfolio_link_text"
                        value={formData.portfolio_link_text || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Link Text (Arabic)</label>
                      <input
                        type="text"
                        name="portfolio_link_text_ar"
                        value={formData.portfolio_link_text_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* CTA Section */}
            {activeTab === 'cta' && (
              <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
                <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Call to Action Section</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                      <input
                        type="text"
                        name="cta_title"
                        value={formData.cta_title || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                      <input
                        type="text"
                        name="cta_title_ar"
                        value={formData.cta_title_ar || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (EN)</label>
                    <textarea
                      name="cta_description"
                      value={formData.cta_description || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
                    <textarea
                      name="cta_description_ar"
                      value={formData.cta_description_ar || ''}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Button Text (EN)</label>
                      <input
                        type="text"
                        name="cta_button_text"
                        value={formData.cta_button_text || ''}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Button Text (Arabic)</label>
                      <input
                        type="text"
                        name="cta_button_text_ar"
                        value={formData.cta_button_text_ar || ''}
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
                onClick={() => setFormData(managementPage || {})}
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
