'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getLandingPageAdmin, updateLandingPage, getVisionCards, createVisionCard, updateVisionCard, getFourCs, createFourC, updateFourC, type CMSLandingPage, type CMSVisionCard, type CMSFourC } from '@/lib/cms';

export default function CMSLandingPagePage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [landingPage, setLandingPage] = useState<CMSLandingPage | null>(null);
  const [formData, setFormData] = useState<Partial<CMSLandingPage>>({});
  const [activeTab, setActiveTab] = useState('landing');
  const [visionCards, setVisionCards] = useState<CMSVisionCard[]>([]);
  const [fourCs, setFourCs] = useState<CMSFourC[]>([]);
  const [editingVisionId, setEditingVisionId] = useState<string | null>(null);
  const [editingFourCId, setEditingFourCId] = useState<string | null>(null);
  const [visionFormData, setVisionFormData] = useState<Partial<CMSVisionCard>>({});
  const [fourCFormData, setFourCFormData] = useState<Partial<CMSFourC>>({});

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

      // Load landing page content
      const page = await getLandingPageAdmin();
      if (page) {
        setLandingPage(page);
        setFormData(page);
      }

      // Load vision cards
      const cards = await getVisionCards(true);
      setVisionCards(cards);

      // Load Four Cs
      const items = await getFourCs(true);
      setFourCs(items);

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

  const handleVisionChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setVisionFormData((prev) => ({
      ...prev,
      [name]: name === 'display_order' ? parseInt(value) : value,
    }));
  };

  const handleFourCChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFourCFormData((prev) => ({
      ...prev,
      [name]: name === 'display_order' ? parseInt(value) : value,
    }));
  };

  const handleEditVision = (card: CMSVisionCard) => {
    setEditingVisionId(card.id);
    setVisionFormData(card);
  };

  const handleEditFourC = (item: CMSFourC) => {
    setEditingFourCId(item.id);
    setFourCFormData(item);
  };

  const handleCancelVision = () => {
    setEditingVisionId(null);
    setVisionFormData({});
  };

  const handleCancelFourC = () => {
    setEditingFourCId(null);
    setFourCFormData({});
  };

  const handleSaveVision = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (!visionFormData.title || !visionFormData.description) {
        alert('Please fill in title and description');
        setIsSaving(false);
        return;
      }

      let updated: CMSVisionCard | null = null;

      if (editingVisionId) {
        updated = await updateVisionCard(editingVisionId, visionFormData);
      } else {
        updated = await createVisionCard({
          title: visionFormData.title,
          title_ar: visionFormData.title_ar,
          description: visionFormData.description,
          description_ar: visionFormData.description_ar,
          icon_type: visionFormData.icon_type || 'globe',
          display_order: visionFormData.display_order || visionCards.length + 1,
          status: visionFormData.status || 'active',
        });
      }

      if (updated) {
        const cards = await getVisionCards(true);
        setVisionCards(cards);
        alert(editingVisionId ? 'Vision card updated!' : 'Vision card created!');
        handleCancelVision();
      } else {
        alert('Failed to save');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('An error occurred while saving');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveFourC = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (!fourCFormData.title || !fourCFormData.description) {
        alert('Please fill in title and description');
        setIsSaving(false);
        return;
      }

      let updated: CMSFourC | null = null;

      if (editingFourCId) {
        updated = await updateFourC(editingFourCId, fourCFormData);
      } else {
        updated = await createFourC({
          title: fourCFormData.title,
          title_ar: fourCFormData.title_ar,
          description: fourCFormData.description,
          description_ar: fourCFormData.description_ar,
          display_order: fourCFormData.display_order || fourCs.length + 1,
          status: fourCFormData.status || 'active',
        });
      }

      if (updated) {
        const items = await getFourCs(true);
        setFourCs(items);
        alert(editingFourCId ? 'Four C updated!' : 'Four C created!');
        handleCancelFourC();
      } else {
        alert('Failed to save');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('An error occurred while saving');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    if (activeTab !== 'landing') return;
    e.preventDefault();
    setIsSaving(true);

    try {
      const updated = await updateLandingPage(formData);

      if (updated) {
        setLandingPage(updated);
        alert('Landing page updated successfully!');
      } else {
        alert('Failed to update landing page');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('An error occurred while saving');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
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
          <Link href="/admin/cms/landing-page" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 md:p-12">
          <div className="mb-12">
            <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-6 block hover:text-orange/80 w-fit">
              ← Back to Dashboard
            </Link>
            <h1 className="text-charcoal text-4xl font-bold mb-2">Landing Page CMS</h1>
            <p className="text-charcoal/60">Manage your landing page content and sections</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-4 py-2 rounded font-medium transition-colors whitespace-nowrap ${
                activeTab === 'landing'
                  ? 'bg-orange text-white'
                  : 'bg-light-clay/30 text-charcoal hover:bg-light-clay/50'
              }`}
            >
              Landing Page
            </button>
            <button
              onClick={() => setActiveTab('vision')}
              className={`px-4 py-2 rounded font-medium transition-colors whitespace-nowrap ${
                activeTab === 'vision'
                  ? 'bg-orange text-white'
                  : 'bg-light-clay/30 text-charcoal hover:bg-light-clay/50'
              }`}
            >
              Vision Cards
            </button>
            <button
              onClick={() => setActiveTab('four-cs')}
              className={`px-4 py-2 rounded font-medium transition-colors whitespace-nowrap ${
                activeTab === 'four-cs'
                  ? 'bg-orange text-white'
                  : 'bg-light-clay/30 text-charcoal hover:bg-light-clay/50'
              }`}
            >
              Four Cs
            </button>
          </div>

          {/* Landing Page Tab */}
          {activeTab === 'landing' && (
          <form onSubmit={handleSave} className="space-y-16">
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Hero Section</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title</label>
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
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle</label>
                  <textarea
                    name="hero_subtitle"
                    value={formData.hero_subtitle || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                  <textarea
                    name="hero_subtitle_ar"
                    value={formData.hero_subtitle_ar || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>
              </div>
            </section>

            {/* About Section */}
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">About Section</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title</label>
                  <input
                    type="text"
                    name="about_title"
                    value={formData.about_title || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="about_title_ar"
                    value={formData.about_title_ar || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Main Description</label>
                  <textarea
                    name="about_description"
                    value={formData.about_description || ''}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Main Description (Arabic)</label>
                  <textarea
                    name="about_description_ar"
                    value={formData.about_description_ar || ''}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Additional Description</label>
                  <textarea
                    name="about_additional"
                    value={formData.about_additional || ''}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Additional Description (Arabic)</label>
                  <textarea
                    name="about_additional_ar"
                    value={formData.about_additional_ar || ''}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>
              </div>
            </section>

            {/* Vision Section */}
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Vision Section</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title</label>
                  <input
                    type="text"
                    name="vision_title"
                    value={formData.vision_title || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="vision_title_ar"
                    value={formData.vision_title_ar || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle</label>
                  <textarea
                    name="vision_subtitle"
                    value={formData.vision_subtitle || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                  <textarea
                    name="vision_subtitle_ar"
                    value={formData.vision_subtitle_ar || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>
              </div>
            </section>

            {/* Team Section */}
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Team Section</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title</label>
                  <input
                    type="text"
                    name="team_title"
                    value={formData.team_title || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="team_title_ar"
                    value={formData.team_title_ar || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle</label>
                  <textarea
                    name="team_subtitle"
                    value={formData.team_subtitle || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Subtitle (Arabic)</label>
                  <textarea
                    name="team_subtitle_ar"
                    value={formData.team_subtitle_ar || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-white p-8 rounded-lg shadow-sm border border-light-clay">
              <h2 className="text-charcoal text-2xl font-bold mb-6 pb-4 border-b border-light-clay">Contact Section</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title</label>
                  <input
                    type="text"
                    name="contact_title"
                    value={formData.contact_title || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="contact_title_ar"
                    value={formData.contact_title_ar || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description</label>
                  <textarea
                    name="contact_description"
                    value={formData.contact_description || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
                  <textarea
                    name="contact_description_ar"
                    value={formData.contact_description_ar || ''}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-charcoal font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="contact_email"
                      value={formData.contact_email || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>

                  <div>
                    <label className="block text-charcoal font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="contact_phone"
                      value={formData.contact_phone || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Office Address</label>
                  <input
                    type="text"
                    name="contact_address"
                    value={formData.contact_address || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">City</label>
                  <input
                    type="text"
                    name="contact_city"
                    value={formData.contact_city || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>
              </div>
            </section>

            {/* Save Button */}
            <div className="flex gap-4 pt-8">
              <button
                type="submit"
                disabled={isSaving}
                className="btn-primary px-8"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
              <Link href="/admin" className="btn-secondary px-8">
                Cancel
              </Link>
            </div>
          </form>
          )}

          {/* Vision Cards Tab */}
          {activeTab === 'vision' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-charcoal text-2xl font-bold mb-6">Current Vision Cards</h2>
              {visionCards.length === 0 ? (
                <p className="text-charcoal/60">No vision cards found. Create one to get started.</p>
              ) : (
                visionCards.map((card) => (
                  <div key={card.id} className="bg-white p-6 rounded-lg shadow-sm border border-light-clay">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-charcoal font-bold">{card.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${card.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {card.status}
                      </span>
                    </div>
                    <p className="text-charcoal/60 text-sm mb-4">{card.description}</p>
                    <button
                      onClick={() => handleEditVision(card)}
                      className="px-4 py-2 bg-orange text-white rounded hover:bg-orange/90 transition-colors text-sm"
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>

            <div>
              <h2 className="text-charcoal text-2xl font-bold mb-6">{editingVisionId ? 'Edit Vision Card' : 'New Vision Card'}</h2>
              <form onSubmit={handleSaveVision} className="bg-white p-8 rounded-lg shadow-sm border border-light-clay space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (EN) *</label>
                  <input
                    type="text"
                    name="title"
                    value={visionFormData.title || ''}
                    onChange={handleVisionChange}
                    placeholder="e.g., Global Perspective"
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    required
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="title_ar"
                    value={visionFormData.title_ar || ''}
                    onChange={handleVisionChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (EN) *</label>
                  <textarea
                    name="description"
                    value={visionFormData.description || ''}
                    onChange={handleVisionChange}
                    placeholder="e.g., Drawing inspiration from architectural excellence worldwide..."
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    required
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
                  <textarea
                    name="description_ar"
                    value={visionFormData.description_ar || ''}
                    onChange={handleVisionChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Icon Type</label>
                  <select
                    name="icon_type"
                    value={visionFormData.icon_type || 'globe'}
                    onChange={handleVisionChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  >
                    <option value="globe">Globe</option>
                    <option value="quality-check">Quality Check</option>
                    <option value="people">People</option>
                  </select>
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Display Order</label>
                  <input
                    type="number"
                    name="display_order"
                    value={visionFormData.display_order || 1}
                    onChange={handleVisionChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Status</label>
                  <select
                    name="status"
                    value={visionFormData.status || 'active'}
                    onChange={handleVisionChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 px-8 py-3 bg-orange hover:bg-orange/90 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? 'Saving...' : editingVisionId ? 'Update Card' : 'Create Card'}
                  </button>
                  {editingVisionId && (
                    <button
                      type="button"
                      onClick={handleCancelVision}
                      className="flex-1 px-8 py-3 bg-charcoal hover:bg-charcoal/80 text-white font-medium rounded"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
          )}

          {/* Four Cs Tab */}
          {activeTab === 'four-cs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-charcoal text-2xl font-bold mb-6">Current Four Cs</h2>
              {fourCs.length === 0 ? (
                <p className="text-charcoal/60">No Four Cs found. Create one to get started.</p>
              ) : (
                fourCs.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm border border-light-clay">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-charcoal font-bold">{item.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${item.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-charcoal/60 text-sm mb-4">{item.description}</p>
                    <button
                      onClick={() => handleEditFourC(item)}
                      className="px-4 py-2 bg-orange text-white rounded hover:bg-orange/90 transition-colors text-sm"
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>

            <div>
              <h2 className="text-charcoal text-2xl font-bold mb-6">{editingFourCId ? 'Edit Four C' : 'New Four C'}</h2>
              <form onSubmit={handleSaveFourC} className="bg-white p-8 rounded-lg shadow-sm border border-light-clay space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (EN) *</label>
                  <input
                    type="text"
                    name="title"
                    value={fourCFormData.title || ''}
                    onChange={handleFourCChange}
                    placeholder="e.g., Craftsmanship"
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    required
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (Arabic)</label>
                  <input
                    type="text"
                    name="title_ar"
                    value={fourCFormData.title_ar || ''}
                    onChange={handleFourCChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (EN) *</label>
                  <textarea
                    name="description"
                    value={fourCFormData.description || ''}
                    onChange={handleFourCChange}
                    placeholder="e.g., Attention to every detail"
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    required
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
                  <textarea
                    name="description_ar"
                    value={fourCFormData.description_ar || ''}
                    onChange={handleFourCChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Display Order</label>
                  <input
                    type="number"
                    name="display_order"
                    value={fourCFormData.display_order || 1}
                    onChange={handleFourCChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Status</label>
                  <select
                    name="status"
                    value={fourCFormData.status || 'active'}
                    onChange={handleFourCChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 px-8 py-3 bg-orange hover:bg-orange/90 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? 'Saving...' : editingFourCId ? 'Update Four C' : 'Create Four C'}
                  </button>
                  {editingFourCId && (
                    <button
                      type="button"
                      onClick={handleCancelFourC}
                      className="flex-1 px-8 py-3 bg-charcoal hover:bg-charcoal/80 text-white font-medium rounded"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
          )}
        </div>
      </div>
    </main>
  );
}
