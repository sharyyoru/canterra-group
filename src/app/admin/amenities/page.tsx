'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import {
  createAmenity,
  deleteAmenity,
  getAllAmenities,
  updateAmenity,
  type Amenity,
} from '@/lib/propertiesAdmin';

const emptyForm = {
  name: '',
  name_ar: '',
  icon: '',
  category: '',
  category_ar: '',
  description: '',
  description_ar: '',
};

export default function AdminAmenitiesPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [searchQuery, setSearchQuery] = useState('');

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

  const loadAmenities = async () => {
    const data = await getAllAmenities();
    setAmenities(data);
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
      await loadAmenities();
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  const handleEdit = (amenity: Amenity) => {
    setEditingId(amenity.id);
    setForm({
      name: amenity.name,
      name_ar: (amenity as any).name_ar || '',
      icon: amenity.icon || '',
      category: amenity.category || '',
      category_ar: (amenity as any).category_ar || '',
      description: amenity.description || '',
      description_ar: (amenity as any).description_ar || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (amenity: Amenity) => {
    if (!confirm(`Delete "${amenity.name}"? This cannot be undone.`)) {
      return;
    }

    const success = await deleteAmenity(amenity.id);
    if (success) {
      setAmenities(amenities.filter((item) => item.id !== amenity.id));
    } else {
      alert('Failed to delete amenity. Please try again.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    const payload = {
      name: form.name.trim(),
      name_ar: form.name_ar.trim() || null,
      icon: form.icon.trim() || null,
      category: form.category.trim() || null,
      category_ar: form.category_ar.trim() || null,
      description: form.description.trim() || null,
      description_ar: form.description_ar.trim() || null,
    };

    if (!payload.name) {
      setIsSaving(false);
      alert('Please enter an amenity name.');
      return;
    }

    const result = editingId
      ? await updateAmenity(editingId, payload)
      : await createAmenity(payload);

    if (!result) {
      setIsSaving(false);
      alert('Unable to save amenity. Please try again.');
      return;
    }

    await loadAmenities();
    setIsSaving(false);
    handleCancelEdit();
  };

  const filteredAmenities = amenities.filter((amenity) => {
    return (
      !searchQuery ||
      amenity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (amenity.category?.toLowerCase().includes(searchQuery.toLowerCase()) || false)
    );
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading amenities...</p>
      </main>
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
          <h2 className="text-charcoal text-xl font-medium mb-1">Amenities</h2>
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
          <Link href="/admin/amenities" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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

        <div className="space-y-2 mt-8">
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
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 px-8 py-8">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-charcoal text-3xl mb-2">Amenities Management</h1>
            <p className="text-charcoal/60">Add, edit, and manage amenity options for properties.</p>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Amenities List */}
          <div>
            {/* Search */}
            <div className="bg-white p-6 shadow-md mb-6">
              <label htmlFor="search" className="block text-sm text-charcoal/70 mb-2">
                Search Amenities
              </label>
              <input
                type="text"
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or category..."
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 shadow-md">
                <p className="text-charcoal/60 text-sm mb-1">Total Amenities</p>
                <p className="text-charcoal text-2xl font-light">{amenities.length}</p>
              </div>
              <div className="bg-white p-4 shadow-md">
                <p className="text-charcoal/60 text-sm mb-1">Found</p>
                <p className="text-charcoal text-2xl font-light">{filteredAmenities.length}</p>
              </div>
            </div>

            {/* Amenities Table */}
            <div className="bg-white shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-light-clay/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Icon
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-charcoal uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-clay">
                    {filteredAmenities.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-charcoal/60">
                          No amenities found. {searchQuery ? 'Try adjusting your search.' : 'Add your first amenity to get started.'}
                        </td>
                      </tr>
                    ) : (
                      filteredAmenities.map((amenity) => (
                        <tr key={amenity.id} className="hover:bg-light-clay/10 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-charcoal font-medium">{amenity.name}</p>
                            {amenity.description && (
                              <p className="text-charcoal/50 text-xs mt-1 line-clamp-1">{amenity.description}</p>
                            )}
                          </td>
                          <td className="px-6 py-4 text-charcoal/70 text-sm">{amenity.category || '-'}</td>
                          <td className="px-6 py-4 text-charcoal/70 text-sm">{amenity.icon || '-'}</td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(amenity)}
                              className="text-charcoal hover:text-orange text-sm"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(amenity)}
                              className="text-charcoal hover:text-red-600 text-sm"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Form Sidebar */}
          <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 space-y-4 h-fit sticky top-8">
            <div>
              <h2 className="text-charcoal text-lg mb-1">
                {editingId ? 'Edit Amenity' : 'Create Amenity'}
              </h2>
              <p className="text-charcoal/60 text-sm">Add or update amenities for properties.</p>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm text-charcoal/70 mb-2">
                Name *
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="e.g., Swimming Pool"
              />
            </div>

            <div>
              <label htmlFor="name_ar" className="block text-sm text-charcoal/70 mb-2">
                Name (Arabic)
              </label>
              <input
                id="name_ar"
                type="text"
                value={form.name_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, name_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="e.g., حمام السباحة"
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm text-charcoal/70 mb-2">
                Category
              </label>
              <input
                id="category"
                type="text"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="e.g., Recreation"
              />
            </div>

            <div>
              <label htmlFor="category_ar" className="block text-sm text-charcoal/70 mb-2">
                Category (Arabic)
              </label>
              <input
                id="category_ar"
                type="text"
                value={form.category_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, category_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="e.g., ترفيه"
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="icon" className="block text-sm text-charcoal/70 mb-2">
                Icon
              </label>
              <input
                id="icon"
                type="text"
                value={form.icon}
                onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="e.g., waves"
              />
              <p className="text-charcoal/50 text-xs mt-2">Bootstrap icon name (optional)</p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm text-charcoal/70 mb-2">
                Description
              </label>
              <textarea
                id="description"
                rows={3}
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="Details about this amenity"
              />
            </div>

            <div>
              <label htmlFor="description_ar" className="block text-sm text-charcoal/70 mb-2">
                Description (Arabic)
              </label>
              <textarea
                id="description_ar"
                rows={3}
                value={form.description_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, description_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="تفاصيل عن هذه الميزة"
                dir="rtl"
              />
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="btn-primary" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary" onClick={handleCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
      </div>
    </main>
  );
}
