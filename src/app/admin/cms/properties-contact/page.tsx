'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getPropertiesContactCMS, updatePropertiesContactCMS } from '@/lib/cms';
import type { CMSPropertiesContact } from '@/lib/cms';

export default function PropertiesContactCMSPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [content, setContent] = useState<Partial<CMSPropertiesContact>>({});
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
    const data = await getPropertiesContactCMS();
    if (data) {
      setContent(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);

    const success = await updatePropertiesContactCMS(content);
    
    if (success) {
      setMessage({ type: 'success', text: 'Properties contact page updated successfully!' });
    } else {
      setMessage({ type: 'error', text: 'Failed to update properties contact page' });
    }

    setSaving(false);
  };

  const handleChange = (field: keyof CMSPropertiesContact, value: string) => {
    setContent({ ...content, [field]: value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <div className="text-charcoal">Loading...</div>
      </div>
    );
  }

  const tabs = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'contact', label: 'Contact Info' },
    { id: 'form', label: 'Contact Form' },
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
          <Link href="/admin/cms/properties-contact" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
            Properties Contact
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-charcoal text-4xl font-bold mb-2">Properties Contact Page</h1>
            <p className="text-charcoal/60">Manage content for the properties contact page</p>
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

          {/* Tabs */}
          <div className="flex gap-4 border-b border-light-clay mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-orange border-b-2 border-orange'
                    : 'text-charcoal/60 hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Hero Section */}
          {activeTab === 'hero' && (
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay mb-8">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Hero Section</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Badge (EN)</label>
                    <input
                      type="text"
                      value={content.hero_badge || ''}
                      onChange={(e) => handleChange('hero_badge', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      placeholder="Contact Us"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Badge (AR)</label>
                    <input
                      type="text"
                      value={content.hero_badge_ar || ''}
                      onChange={(e) => handleChange('hero_badge_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                      placeholder="اتصل بنا"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Title (EN)</label>
                    <input
                      type="text"
                      value={content.hero_title || ''}
                      onChange={(e) => handleChange('hero_title', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Title (AR)</label>
                    <input
                      type="text"
                      value={content.hero_title_ar || ''}
                      onChange={(e) => handleChange('hero_title_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (EN)</label>
                    <textarea
                      value={content.hero_description || ''}
                      onChange={(e) => handleChange('hero_description', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Description (AR)</label>
                    <textarea
                      value={content.hero_description_ar || ''}
                      onChange={(e) => handleChange('hero_description_ar', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Contact Info Section */}
          {activeTab === 'contact' && (
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay mb-8">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Contact Information</h2>
              
              <div className="space-y-8">
                {/* Section Title */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Section Title (EN)</label>
                    <input
                      type="text"
                      value={content.section_title || ''}
                      onChange={(e) => handleChange('section_title', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      placeholder="Get in Touch"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Section Title (AR)</label>
                    <input
                      type="text"
                      value={content.section_title_ar || ''}
                      onChange={(e) => handleChange('section_title_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Sales Office */}
                <div className="pt-6 border-t border-light-clay">
                  <h3 className="text-charcoal font-bold mb-4">Sales Office</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Office Title (EN)</label>
                      <input
                        type="text"
                        value={content.office_title || ''}
                        onChange={(e) => handleChange('office_title', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Office Title (AR)</label>
                      <input
                        type="text"
                        value={content.office_title_ar || ''}
                        onChange={(e) => handleChange('office_title_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Address (EN)</label>
                      <textarea
                        value={content.office_address || ''}
                        onChange={(e) => handleChange('office_address', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Address (AR)</label>
                      <textarea
                        value={content.office_address_ar || ''}
                        onChange={(e) => handleChange('office_address_ar', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="pt-6 border-t border-light-clay">
                  <h3 className="text-charcoal font-bold mb-4">Phone Numbers</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Phone Title (EN)</label>
                      <input
                        type="text"
                        value={content.phone_title || ''}
                        onChange={(e) => handleChange('phone_title', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Phone Title (AR)</label>
                      <input
                        type="text"
                        value={content.phone_title_ar || ''}
                        onChange={(e) => handleChange('phone_title_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Sales Phone</label>
                      <input
                        type="text"
                        value={content.phone_sales || ''}
                        onChange={(e) => handleChange('phone_sales', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">General Phone</label>
                      <input
                        type="text"
                        value={content.phone_general || ''}
                        onChange={(e) => handleChange('phone_general', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                  </div>
                </div>

                {/* Email Addresses */}
                <div className="pt-6 border-t border-light-clay">
                  <h3 className="text-charcoal font-bold mb-4">Email Addresses</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Email Title (EN)</label>
                      <input
                        type="text"
                        value={content.email_title || ''}
                        onChange={(e) => handleChange('email_title', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Email Title (AR)</label>
                      <input
                        type="text"
                        value={content.email_title_ar || ''}
                        onChange={(e) => handleChange('email_title_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Sales Email</label>
                      <input
                        type="email"
                        value={content.email_sales || ''}
                        onChange={(e) => handleChange('email_sales', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Info Email</label>
                      <input
                        type="email"
                        value={content.email_info || ''}
                        onChange={(e) => handleChange('email_info', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="pt-6 border-t border-light-clay">
                  <h3 className="text-charcoal font-bold mb-4">Office Hours</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Hours Title (EN)</label>
                      <input
                        type="text"
                        value={content.hours_title || ''}
                        onChange={(e) => handleChange('hours_title', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Hours Title (AR)</label>
                      <input
                        type="text"
                        value={content.hours_title_ar || ''}
                        onChange={(e) => handleChange('hours_title_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Weekday Hours (EN)</label>
                      <input
                        type="text"
                        value={content.hours_weekday || ''}
                        onChange={(e) => handleChange('hours_weekday', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Weekday Hours (AR)</label>
                      <input
                        type="text"
                        value={content.hours_weekday_ar || ''}
                        onChange={(e) => handleChange('hours_weekday_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Saturday Hours (EN)</label>
                      <input
                        type="text"
                        value={content.hours_saturday || ''}
                        onChange={(e) => handleChange('hours_saturday', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Saturday Hours (AR)</label>
                      <input
                        type="text"
                        value={content.hours_saturday_ar || ''}
                        onChange={(e) => handleChange('hours_saturday_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Sunday Hours (EN)</label>
                      <input
                        type="text"
                        value={content.hours_sunday || ''}
                        onChange={(e) => handleChange('hours_sunday', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Sunday Hours (AR)</label>
                      <input
                        type="text"
                        value={content.hours_sunday_ar || ''}
                        onChange={(e) => handleChange('hours_sunday_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>

                {/* Private Viewings */}
                <div className="pt-6 border-t border-light-clay">
                  <h3 className="text-charcoal font-bold mb-4">Private Viewings</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Viewing Title (EN)</label>
                      <input
                        type="text"
                        value={content.viewing_title || ''}
                        onChange={(e) => handleChange('viewing_title', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Viewing Title (AR)</label>
                      <input
                        type="text"
                        value={content.viewing_title_ar || ''}
                        onChange={(e) => handleChange('viewing_title_ar', e.target.value)}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-4">
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Viewing Description (EN)</label>
                      <textarea
                        value={content.viewing_description || ''}
                        onChange={(e) => handleChange('viewing_description', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal font-medium mb-2">Viewing Description (AR)</label>
                      <textarea
                        value={content.viewing_description_ar || ''}
                        onChange={(e) => handleChange('viewing_description_ar', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Contact Form Section */}
          {activeTab === 'form' && (
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay mb-8">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Contact Form Section</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Form Title (EN)</label>
                    <input
                      type="text"
                      value={content.form_title || ''}
                      onChange={(e) => handleChange('form_title', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Form Title (AR)</label>
                    <input
                      type="text"
                      value={content.form_title_ar || ''}
                      onChange={(e) => handleChange('form_title_ar', e.target.value)}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Form Description (EN)</label>
                    <textarea
                      value={content.form_description || ''}
                      onChange={(e) => handleChange('form_description', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Form Description (AR)</label>
                    <textarea
                      value={content.form_description_ar || ''}
                      onChange={(e) => handleChange('form_description_ar', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                      dir="rtl"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary px-8"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
