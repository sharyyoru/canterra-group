'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getFourCs, createFourC, updateFourC, type CMSFourC } from '@/lib/cms';

export default function CMSFourCsPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [fourCs, setFourCs] = useState<CMSFourC[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<CMSFourC>>({});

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

      // Load Four Cs
      const items = await getFourCs(true); // Include inactive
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
      [name]: name === 'display_order' ? parseInt(value) : value,
    }));
  };

  const handleEditItem = (item: CMSFourC) => {
    setEditingId(item.id);
    setFormData(item);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (!formData.title || !formData.description) {
        alert('Please fill in title and description');
        setIsSaving(false);
        return;
      }

      let updated: CMSFourC | null = null;

      if (editingId) {
        // Update existing item
        updated = await updateFourC(editingId, formData);
      } else {
        // Create new item
        updated = await createFourC({
          title: formData.title,
          title_ar: formData.title_ar,
          description: formData.description,
          description_ar: formData.description_ar,
          display_order: formData.display_order || fourCs.length + 1,
          status: formData.status || 'active',
        });
      }

      if (updated) {
        // Reload items
        const items = await getFourCs(true);
        setFourCs(items);
        alert(editingId ? 'Four C updated successfully!' : 'Four C created successfully!');
        handleCancel();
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

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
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
        </nav>

        <nav className="space-y-2 mt-8">
          <div className="px-4 py-2 text-charcoal/60 text-xs font-medium tracking-wider uppercase">CMS</div>
          <Link href="/admin/cms/landing-page" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Landing Page
          </Link>
          <Link href="/admin/cms/about" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            About Page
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
          <Link href="/admin/blog" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Blog Posts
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
            <h1 className="text-charcoal text-4xl font-bold mb-2">Four Cs CMS</h1>
            <p className="text-charcoal/60">Manage your Four Cs section (Craftsmanship, Commitment, Care, Confidence)</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Items List */}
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
                      onClick={() => handleEditItem(item)}
                      className="px-4 py-2 bg-orange text-white rounded hover:bg-orange/90 transition-colors text-sm"
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Edit Form */}
            <div>
              <h2 className="text-charcoal text-2xl font-bold mb-6">{editingId ? 'Edit Four C' : 'New Four C'}</h2>
              <form onSubmit={handleSave} className="bg-white p-8 rounded-lg shadow-sm border border-light-clay space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">Title (EN) *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title || ''}
                    onChange={handleChange}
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
                    value={formData.title_ar || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                    dir="rtl"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Description (EN) *</label>
                  <textarea
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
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
                    value={formData.description_ar || ''}
                    onChange={handleChange}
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
                    value={formData.display_order || 1}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-light-clay rounded focus:outline-none focus:border-orange"
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-medium mb-2">Status</label>
                  <select
                    name="status"
                    value={formData.status || 'active'}
                    onChange={handleChange}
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
                    {isSaving ? 'Saving...' : editingId ? 'Update Four C' : 'Create Four C'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex-1 px-8 py-3 bg-charcoal hover:bg-charcoal/80 text-white font-medium rounded"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
