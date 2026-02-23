'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import {
  createProperty,
  deleteProperty,
  getAdminProperties,
  getAllAmenities,
  setPropertyImages,
  setPropertyAmenities,
  updateProperty,
  type PropertyRecord,
  type Amenity,
} from '@/lib/propertiesAdmin';

const emptyForm = {
  title: '',
  title_ar: '',
  address: '',
  address_ar: '',
  city: '',
  city_ar: '',
  state: '',
  zipCode: '',
  price: '',
  type: 'residential' as PropertyRecord['type'],
  category: '',
  category_ar: '',
  bedrooms: '',
  bathrooms: '',
  sqft: '',
  description: '',
  description_ar: '',
  features: '',
  features_ar: '',
  images: '',
  amenityIds: [] as string[],
  featured: false,
  status: 'available' as PropertyRecord['status'],
  yearBuilt: '',
};

function parseLines(value: string) {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatLines(values: string[]) {
  return (values || []).join('\n');
}

function parseOptionalNumber(value: string) {
  if (!value.trim()) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatCurrency(value?: number | null) {
  if (value === null || value === undefined) {
    return '-';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function AdminPropertiesPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [properties, setProperties] = useState<PropertyRecord[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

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

  const loadData = async () => {
    const [propertiesData, amenitiesData] = await Promise.all([
      getAdminProperties(),
      getAllAmenities(),
    ]);
    setProperties(propertiesData);
    setAmenities(amenitiesData);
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
      await loadData();
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  const handleEdit = (property: PropertyRecord) => {
    setEditingId(property.id);
    setForm({
      title: property.title,
      title_ar: (property as any).title_ar || '',
      address: property.address,
      address_ar: (property as any).address_ar || '',
      city: property.city,
      city_ar: (property as any).city_ar || '',
      state: property.state,
      zipCode: property.zip_code,
      price: property.price?.toString() || '',
      type: property.type,
      category: property.category,
      category_ar: (property as any).category_ar || '',
      bedrooms: property.bedrooms?.toString() || '',
      bathrooms: property.bathrooms?.toString() || '',
      sqft: property.sqft?.toString() || '',
      description: property.description,
      description_ar: (property as any).description_ar || '',
      features: formatLines(property.features || []),
      features_ar: formatLines((property as any).features_ar || []),
      images: formatLines(property.images || []),
      amenityIds: (property.amenities || []).map((a) => a.id),
      featured: property.featured,
      status: property.status,
      yearBuilt: property.year_built?.toString() || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (property: PropertyRecord) => {
    if (!confirm(`Delete "${property.title}"? This cannot be undone.`)) {
      return;
    }

    const success = await deleteProperty(property.id);
    if (success) {
      setProperties(properties.filter((item) => item.id !== property.id));
    } else {
      alert('Failed to delete property. Please try again.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    const payload = {
      title: form.title.trim(),
      title_ar: form.title_ar.trim() || null,
      address: form.address.trim(),
      address_ar: form.address_ar.trim() || null,
      city: form.city.trim(),
      city_ar: form.city_ar.trim() || null,
      state: form.state.trim(),
      zip_code: form.zipCode.trim(),
      price: parseOptionalNumber(form.price) ?? 0,
      type: form.type,
      category: form.category.trim(),
      category_ar: form.category_ar.trim() || null,
      bedrooms: parseOptionalNumber(form.bedrooms),
      bathrooms: parseOptionalNumber(form.bathrooms),
      sqft: parseOptionalNumber(form.sqft) ?? 0,
      description: form.description.trim(),
      description_ar: form.description_ar.trim() || null,
      features: parseLines(form.features),
      features_ar: parseLines(form.features_ar) || null,
      featured: form.featured,
      status: form.status,
      year_built: parseOptionalNumber(form.yearBuilt),
    };

    const imageUrls = parseLines(form.images);

    if (!payload.title || !payload.address || !payload.city || !payload.state || !payload.zip_code) {
      setIsSaving(false);
      alert('Please fill in title, address, city, state, and zip code.');
      return;
    }

    if (!payload.category || !payload.description) {
      setIsSaving(false);
      alert('Please fill in category and description.');
      return;
    }

    if (!payload.price || !payload.sqft) {
      setIsSaving(false);
      alert('Please provide price and square footage.');
      return;
    }

    const result = editingId
      ? await updateProperty(editingId, payload)
      : await createProperty(payload);

    if (!result) {
      setIsSaving(false);
      alert('Unable to save property. Please try again.');
      return;
    }

    const imagesSaved = await setPropertyImages(result.id, imageUrls);
    if (!imagesSaved) {
      setIsSaving(false);
      alert('Property saved, but images failed to update. Please try again.');
      return;
    }

    const amenitiesSaved = await setPropertyAmenities(result.id, form.amenityIds);
    if (!amenitiesSaved) {
      setIsSaving(false);
      alert('Property saved, but amenities failed to update. Please try again.');
      return;
    }

    await loadData();
    setIsSaving(false);
    handleCancelEdit();
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        !searchQuery ||
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = filterStatus === 'all' || property.status === filterStatus;
      const matchesType = filterType === 'all' || property.type === filterType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [properties, searchQuery, filterStatus, filterType]);

  const sortedProperties = useMemo(() => {
    return [...filteredProperties].sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return a.title.localeCompare(b.title);
    });
  }, [filteredProperties]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading properties...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light-clay/30 flex">
      {/* Navigation Sidebar */}
      <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block hover:text-orange/80">
            ← Dashboard
          </Link>
          <h2 className="text-charcoal text-xl font-medium mb-1">Properties</h2>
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
          <Link href="/admin/properties" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
            <h1 className="text-charcoal text-3xl mb-2">Properties Management</h1>
            <p className="text-charcoal/60">Manage listings, pricing, status, and featured items.</p>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6">
          {/* Main Content */}
          <div>
            {/* Filters */}
            <div className="bg-white p-6 shadow-md mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="search" className="block text-sm text-charcoal/70 mb-2">
                    Search Properties
                  </label>
                  <input
                    type="text"
                    id="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Title, address, or city..."
                    className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="statusFilter" className="block text-sm text-charcoal/70 mb-2">
                    Status
                  </label>
                  <select
                    id="statusFilter"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  >
                    <option value="all">All Status</option>
                    <option value="available">Available</option>
                    <option value="pending">Pending</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="typeFilter" className="block text-sm text-charcoal/70 mb-2">
                    Type
                  </label>
                  <select
                    id="typeFilter"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  >
                    <option value="all">All Types</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 shadow-md">
                <p className="text-charcoal/60 text-sm mb-1">Total</p>
                <p className="text-charcoal text-2xl font-light">{properties.length}</p>
              </div>
              <div className="bg-white p-4 shadow-md">
                <p className="text-charcoal/60 text-sm mb-1">Filtered</p>
                <p className="text-charcoal text-2xl font-light">{filteredProperties.length}</p>
              </div>
              <div className="bg-white p-4 shadow-md">
                <p className="text-charcoal/60 text-sm mb-1">Featured</p>
                <p className="text-charcoal text-2xl font-light">{properties.filter((p) => p.featured).length}</p>
              </div>
            </div>

            {/* Properties List */}
            <div className="bg-white shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-light-clay/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Property
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        City
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-charcoal uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-clay">
                    {sortedProperties.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-charcoal/60">
                          No properties found. {searchQuery || filterStatus !== 'all' || filterType !== 'all' ? 'Try adjusting your filters.' : 'Create your first listing.'}
                        </td>
                      </tr>
                    ) : (
                      sortedProperties.map((property) => (
                        <tr key={property.id} className="hover:bg-light-clay/10 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-charcoal font-medium">{property.title}</p>
                            <p className="text-charcoal/50 text-xs mt-1 line-clamp-1">{property.address}</p>
                            {property.featured && (
                              <span className="inline-block mt-2 px-2 py-1 bg-orange/10 text-orange text-xs">
                                Featured
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-charcoal/70 text-sm">{property.type}</td>
                          <td className="px-6 py-4 text-charcoal/70 text-sm">
                            {property.city}, {property.state}
                          </td>
                          <td className="px-6 py-4 text-charcoal/70 text-sm">{formatCurrency(property.price)}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-block px-2 py-1 text-xs ${
                                property.status === 'available'
                                  ? 'bg-green-50 text-green-700'
                                  : property.status === 'pending'
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {property.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(property)}
                              className="text-charcoal hover:text-orange text-sm"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(property)}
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

          {/* Sidebar Form */}
          <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 space-y-4 h-fit sticky top-8 overflow-y-auto max-h-[calc(100vh-40px)]">
            <div>
              <h2 className="text-charcoal text-lg mb-1">
                {editingId ? 'Edit Property' : 'Create Property'}
              </h2>
              <p className="text-charcoal/60 text-sm">Manage listings and amenities.</p>
            </div>

            <hr className="border-light-clay" />

            <div>
              <label htmlFor="title" className="block text-sm text-charcoal/70 mb-2">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="The Pinnacle Penthouse"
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
                onChange={(e) => setForm((prev) => ({ ...prev, title_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="البنتهاوس الشاهق"
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm text-charcoal/70 mb-2">
                Address
              </label>
              <input
                id="address"
                type="text"
                value={form.address}
                onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="432 Park Avenue"
              />
            </div>

            <div>
              <label htmlFor="address_ar" className="block text-sm text-charcoal/70 mb-2">
                Address (Arabic)
              </label>
              <input
                id="address_ar"
                type="text"
                value={form.address_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, address_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="شارع بارك 432"
                dir="rtl"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="city" className="block text-sm text-charcoal/70 mb-2">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="New York"
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm text-charcoal/70 mb-2">
                  State
                </label>
                <input
                  id="state"
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="NY"
                />
              </div>
            </div>

            <div>
              <label htmlFor="city_ar" className="block text-sm text-charcoal/70 mb-2">
                City (Arabic)
              </label>
              <input
                id="city_ar"
                type="text"
                value={form.city_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, city_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                placeholder="نيويورك"
                dir="rtl"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="zipCode" className="block text-sm text-charcoal/70 mb-2">
                  Zip Code
                </label>
                <input
                  id="zipCode"
                  type="text"
                  value={form.zipCode}
                  onChange={(e) => setForm((prev) => ({ ...prev, zipCode: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="10022"
                />
              </div>
              <div>
                <label htmlFor="price" className="block text-sm text-charcoal/70 mb-2">
                  Price
                </label>
                <input
                  id="price"
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="8500000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="type" className="block text-sm text-charcoal/70 mb-2">
                  Type
                </label>
                <select
                  id="type"
                  value={form.type}
                  onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value as PropertyRecord['type'] }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                </select>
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
                  placeholder="Penthouse"
                />
              </div>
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
                placeholder="البنتهاوس"
                dir="rtl"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor="bedrooms" className="block text-sm text-charcoal/70 mb-2">
                  Bedrooms
                </label>
                <input
                  id="bedrooms"
                  type="number"
                  value={form.bedrooms}
                  onChange={(e) => setForm((prev) => ({ ...prev, bedrooms: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="bathrooms" className="block text-sm text-charcoal/70 mb-2">
                  Bathrooms
                </label>
                <input
                  id="bathrooms"
                  type="number"
                  value={form.bathrooms}
                  onChange={(e) => setForm((prev) => ({ ...prev, bathrooms: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="sqft" className="block text-sm text-charcoal/70 mb-2">
                  Sq Ft
                </label>
                <input
                  id="sqft"
                  type="number"
                  value={form.sqft}
                  onChange={(e) => setForm((prev) => ({ ...prev, sqft: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                />
              </div>
            </div>

            <div>
              <label htmlFor="yearBuilt" className="block text-sm text-charcoal/70 mb-2">
                Year Built
              </label>
              <input
                id="yearBuilt"
                type="number"
                value={form.yearBuilt}
                onChange={(e) => setForm((prev) => ({ ...prev, yearBuilt: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
              />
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
                dir="rtl"
              />
            </div>

            <div>
              <label htmlFor="features" className="block text-sm text-charcoal/70 mb-2">
                Features (one per line)
              </label>
              <textarea
                id="features"
                rows={2}
                value={form.features}
                onChange={(e) => setForm((prev) => ({ ...prev, features: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="features_ar" className="block text-sm text-charcoal/70 mb-2">
                Features (Arabic, one per line)
              </label>
              <textarea
                id="features_ar"
                rows={2}
                value={form.features_ar}
                onChange={(e) => setForm((prev) => ({ ...prev, features_ar: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                dir="rtl"
              />
            </div>

            <div>
              <label className="block text-sm text-charcoal/70 mb-2">Amenities</label>
              <div className="space-y-2 max-h-48 overflow-y-auto border border-light-clay bg-light-clay/10 p-3">
                {amenities.length === 0 ? (
                  <p className="text-charcoal/60 text-sm">
                    No amenities available. Create some in{' '}
                    <Link href="/admin/amenities" className="text-orange hover:underline">
                      Amenities Management
                    </Link>
                  </p>
                ) : (
                  amenities.map((amenity) => (
                    <label key={amenity.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.amenityIds.includes(amenity.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setForm((prev) => ({
                              ...prev,
                              amenityIds: [...prev.amenityIds, amenity.id],
                            }));
                          } else {
                            setForm((prev) => ({
                              ...prev,
                              amenityIds: prev.amenityIds.filter((id) => id !== amenity.id),
                            }));
                          }
                        }}
                        className="h-4 w-4"
                      />
                      <span className="text-sm text-charcoal">{amenity.name}</span>
                      {amenity.category && <span className="text-xs text-charcoal/50">({amenity.category})</span>}
                    </label>
                  ))
                )}
              </div>
            </div>

            <div>
              <label htmlFor="images" className="block text-sm text-charcoal/70 mb-2">
                Images (one per line)
              </label>
              <textarea
                id="images"
                rows={3}
                value={form.images}
                onChange={(e) => setForm((prev) => ({ ...prev, images: e.target.value }))}
                className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="status" className="block text-sm text-charcoal/70 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  value={form.status}
                  onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as PropertyRecord['status'] }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                >
                  <option value="available">Available</option>
                  <option value="pending">Pending</option>
                  <option value="sold">Sold</option>
                </select>
              </div>
              <div className="flex items-center gap-3 pt-6">
                <input
                  id="featured"
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                  className="h-4 w-4"
                />
                <label htmlFor="featured" className="text-sm text-charcoal/70">
                  Featured
                </label>
              </div>
            </div>

            <hr className="border-light-clay" />

            <div className="flex flex-col gap-2">
              <button type="submit" className="btn-primary w-full" disabled={isSaving}>
                {isSaving ? 'Saving...' : editingId ? 'Update Property' : 'Create Property'}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary w-full" onClick={handleCancelEdit}>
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
