'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { createService, deleteService, getServices, updateService, type Service } from '@/lib/services';

const emptyForm = {
  title: '',
  title_ar: '',
  slug: '',
  summary: '',
  summary_ar: '',
  features: '',
  features_ar: '',
  status: 'active' as Service['status'],
  displayOrder: 1,
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function parseFeatures(value: string) {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatFeatures(features: string[]) {
  return (features || []).join('\n');
}

export default function AdminServicesPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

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

  const loadServices = async () => {
    const data = await getServices({ includeInactive: true });
    setServices(data);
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
      await loadServices();
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setForm({
      title: service.title,
      title_ar: (service as any).title_ar || '',
      slug: service.slug,
      summary: service.summary,
      summary_ar: (service as any).summary_ar || '',
      features: formatFeatures(service.features || []),
      features_ar: formatFeatures((service as any).features_ar || []),
      status: service.status,
      displayOrder: service.display_order ?? 1,
    });
    setSlugTouched(true);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSlugTouched(false);
  };

  const handleDelete = async (service: Service) => {
    if (!confirm(`Delete "${service.title}"? This cannot be undone.`)) {
      return;
    }

    const success = await deleteService(service.id);
    if (success) {
      setServices(services.filter((item) => item.id !== service.id));
    } else {
      alert('Failed to delete service. Please try again.');
    }
  };

  const sortedServices = useMemo(() => {
    return [...services].sort((a, b) => {
      if (a.display_order === b.display_order) {
        return a.title.localeCompare(b.title);
      }
      return (a.display_order ?? 0) - (b.display_order ?? 0);
    });
  }, [services]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    const payload = {
      title: form.title.trim(),
      title_ar: form.title_ar.trim() || undefined,
      slug: form.slug.trim(),
      summary: form.summary.trim(),
      summary_ar: form.summary_ar.trim() || undefined,
      features: parseFeatures(form.features),
      features_ar: parseFeatures(form.features_ar) || undefined,
      status: form.status,
      display_order: Number.isFinite(form.displayOrder) ? form.displayOrder : 1,
    };

    if (!payload.title || !payload.slug || !payload.summary) {
      setIsSaving(false);
      alert('Please fill in title, slug, and summary.');
      return;
    }

    const result = editingId
      ? await updateService(editingId, payload)
      : await createService(payload);

    if (!result) {
      setIsSaving(false);
      alert('Unable to save service. Please try again.');
      return;
    }

    await loadServices();
    setIsSaving(false);
    handleCancelEdit();
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading services...</p>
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
          <h2 className="text-charcoal text-xl font-medium mb-1">Services</h2>
          <p className="text-charcoal/60 text-sm">{email}</p>
        </div>

        <button type="button" className="btn-secondary w-full mb-8" onClick={handleSignOut}>
          Sign out
        </button>

        <nav className="space-y-2 border-b border-light-clay pb-8">
          <Link href="/admin/projects" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Projects
          </Link>
          <Link href="/admin/services" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
            <h1 className="text-charcoal text-3xl mb-2">Services Management</h1>
            <p className="text-charcoal/60">Maintain service offerings and service copy.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-6">
          <div className="bg-white shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-light-clay/30">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">Slug</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">Order</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-charcoal uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-clay">
                  {sortedServices.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-charcoal/60">
                        No services yet. Create the first service to get started.
                      </td>
                    </tr>
                  ) : (
                    sortedServices.map((service) => (
                      <tr key={service.id} className="hover:bg-light-clay/10 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-charcoal font-medium">{service.title}</p>
                          <p className="text-charcoal/50 text-xs mt-1 line-clamp-1">{service.summary}</p>
                        </td>
                        <td className="px-6 py-4 text-charcoal/70 text-sm">{service.slug}</td>
                        <td className="px-6 py-4 text-charcoal/70 text-sm">{service.display_order ?? 0}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-2 py-1 text-xs ${
                              service.status === 'active'
                                ? 'bg-green-50 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {service.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(service)}
                            className="text-charcoal hover:text-orange text-sm"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(service)}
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

          <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 space-y-4">
            <div>
              <h2 className="text-charcoal text-lg mb-1">
                {editingId ? 'Edit Service' : 'Create Service'}
              </h2>
              <p className="text-charcoal/60 text-sm">
                Update your public service offerings and ordering.
              </p>
            </div>

            <div>
              <label htmlFor="title" className="block text-sm text-charcoal/70 mb-2">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={(event) => {
                  const value = event.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title: value,
                    slug: slugTouched ? prev.slug : slugify(value),
                  }));
                }}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="Residential Management"
              />
            </div>

            <div>
              <label htmlFor="title_ar" className="block text-sm text-charcoal/70 mb-2">
                Title (Arabic)
              </label>
              <input
                id="title_ar"
                type="text"
                value={form.title_ar}
                onChange={(event) => setForm((prev) => ({ ...prev, title_ar: event.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="إدارة المناطق السكنية"
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="slug" className="block text-sm text-charcoal/70 mb-2">
                Slug
              </label>
              <input
                id="slug"
                type="text"
                value={form.slug}
                onChange={(event) => {
                  setForm((prev) => ({ ...prev, slug: event.target.value }));
                  setSlugTouched(true);
                }}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="residential"
              />
            </div>

            <div>
              <label htmlFor="summary" className="block text-sm text-charcoal/70 mb-2">
                Summary
              </label>
              <textarea
                id="summary"
                rows={3}
                value={form.summary}
                onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="Short description for the service overview."
              />
            </div>

            <div>
              <label htmlFor="summary_ar" className="block text-sm text-charcoal/70 mb-2">
                Summary (Arabic)
              </label>
              <textarea
                id="summary_ar"
                rows={3}
                value={form.summary_ar}
                onChange={(event) => setForm((prev) => ({ ...prev, summary_ar: event.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="وصف قصير لملخص الخدمة."
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="features" className="block text-sm text-charcoal/70 mb-2">
                Features (one per line)
              </label>
              <textarea
                id="features"
                rows={6}
                value={form.features}
                onChange={(event) => setForm((prev) => ({ ...prev, features: event.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="Tenant screening and placement"
              />
            </div>

            <div>
              <label htmlFor="features_ar" className="block text-sm text-charcoal/70 mb-2">
                Features (Arabic, one per line)
              </label>
              <textarea
                id="features_ar"
                rows={6}
                value={form.features_ar}
                onChange={(event) => setForm((prev) => ({ ...prev, features_ar: event.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="الفحص والتوظيف"
                dir="rtl"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="displayOrder" className="block text-sm text-charcoal/70 mb-2">
                  Display Order
                </label>
                <input
                  id="displayOrder"
                  type="number"
                  min={1}
                  value={form.displayOrder}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, displayOrder: Number(event.target.value) }))
                  }
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="status" className="block text-sm text-charcoal/70 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  value={form.status}
                  onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value as Service['status'] }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="btn-primary" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update Service' : 'Create Service'}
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
