'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import {
  createLead,
  deleteLead,
  getAllLeads,
  searchLeads,
  updateLead,
  type Lead,
} from '@/lib/leadsAdmin';

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
  property_title: '',
  source: 'website',
  status: 'new' as Lead['status'],
  notes: '',
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function AdminLeadsPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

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

  const loadLeads = async () => {
    const data = await getAllLeads();
    setLeads(data);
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
      await loadLeads();
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  const handleEdit = (lead: Lead) => {
    setEditingId(lead.id);
    setForm({
      first_name: lead.first_name,
      last_name: lead.last_name,
      email: lead.email,
      phone: lead.phone || '',
      interest: lead.interest || '',
      message: lead.message || '',
      property_title: lead.property_title || '',
      source: lead.source,
      status: lead.status,
      notes: lead.notes || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (lead: Lead) => {
    if (!confirm(`Delete lead from ${lead.first_name} ${lead.last_name}? This cannot be undone.`)) {
      return;
    }

    const success = await deleteLead(lead.id);
    if (success) {
      setLeads(leads.filter((item) => item.id !== lead.id));
    } else {
      alert('Failed to delete lead. Please try again.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    const payload = {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      interest: form.interest.trim() || undefined,
      message: form.message.trim() || undefined,
      property_title: form.property_title.trim() || undefined,
      source: form.source,
      status: form.status,
      notes: form.notes.trim() || undefined,
    };

    if (!payload.first_name || !payload.last_name || !payload.email) {
      setIsSaving(false);
      alert('Please fill in first name, last name, and email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      setIsSaving(false);
      alert('Please enter a valid email address.');
      return;
    }

    const result = editingId
      ? await updateLead(editingId, payload)
      : await createLead(payload);

    if (!result) {
      setIsSaving(false);
      alert('Unable to save lead. Please try again.');
      return;
    }

    await loadLeads();
    setIsSaving(false);
    handleCancelEdit();
  };

  const filteredLeads = useMemo(() => {
    let filtered = leads;

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (lead) =>
          lead.first_name.toLowerCase().includes(lowerQuery) ||
          lead.last_name.toLowerCase().includes(lowerQuery) ||
          lead.email.toLowerCase().includes(lowerQuery) ||
          lead.phone?.toLowerCase().includes(lowerQuery)
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter((lead) => lead.status === filterStatus);
    }

    return filtered;
  }, [leads, searchQuery, filterStatus]);

  const statusCounts = useMemo(() => {
    return {
      new: leads.filter((l) => l.status === 'new').length,
      contacted: leads.filter((l) => l.status === 'contacted').length,
      qualified: leads.filter((l) => l.status === 'qualified').length,
      converted: leads.filter((l) => l.status === 'converted').length,
      lost: leads.filter((l) => l.status === 'lost').length,
    };
  }, [leads]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading leads...</p>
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
          <h2 className="text-charcoal text-xl font-medium mb-1">Leads</h2>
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
          <Link href="/admin/leads" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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
            <h1 className="text-charcoal text-3xl mb-2">Leads Management</h1>
            <p className="text-charcoal/60">Track and manage customer inquiries.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
            {/* Main Content */}
            <div>
              {/* Filters */}
              <div className="bg-white p-6 shadow-md mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="search" className="block text-sm text-charcoal/70 mb-2">
                      Search Leads
                    </label>
                    <input
                      type="text"
                      id="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Name, email, or phone..."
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
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="converted">Converted</option>
                      <option value="lost">Lost</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-white p-4 shadow-md">
                  <p className="text-charcoal/60 text-sm mb-1">Total</p>
                  <p className="text-charcoal text-2xl font-light">{leads.length}</p>
                </div>
                <div className="bg-white p-4 shadow-md">
                  <p className="text-charcoal/60 text-sm mb-1">New</p>
                  <p className="text-charcoal text-2xl font-light">{statusCounts.new}</p>
                </div>
                <div className="bg-white p-4 shadow-md">
                  <p className="text-charcoal/60 text-sm mb-1">Contacted</p>
                  <p className="text-charcoal text-2xl font-light">{statusCounts.contacted}</p>
                </div>
                <div className="bg-white p-4 shadow-md">
                  <p className="text-charcoal/60 text-sm mb-1">Qualified</p>
                  <p className="text-charcoal text-2xl font-light">{statusCounts.qualified}</p>
                </div>
                <div className="bg-white p-4 shadow-md">
                  <p className="text-charcoal/60 text-sm mb-1">Converted</p>
                  <p className="text-charcoal text-2xl font-light">{statusCounts.converted}</p>
                </div>
              </div>

              {/* Leads List */}
              <div className="bg-white shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-light-clay/30">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Phone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Property
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-charcoal uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-clay">
                      {filteredLeads.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-8 text-center text-charcoal/60">
                            No leads found. {searchQuery || filterStatus !== 'all' ? 'Try adjusting your filters.' : 'Start collecting leads.'}
                          </td>
                        </tr>
                      ) : (
                        filteredLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-light-clay/10 transition-colors">
                            <td className="px-6 py-4">
                              <p className="text-charcoal font-medium">
                                {lead.first_name} {lead.last_name}
                              </p>
                            </td>
                            <td className="px-6 py-4 text-charcoal/70 text-sm">{lead.email}</td>
                            <td className="px-6 py-4 text-charcoal/70 text-sm">{lead.phone || '-'}</td>
                            <td className="px-6 py-4 text-sm">
                              {lead.property_title ? (
                                lead.property_id ? (
                                  <Link
                                    href={`/properties/${lead.property_id}`}
                                    className="text-orange hover:text-orange/80 transition-colors"
                                  >
                                    {lead.property_title}
                                  </Link>
                                ) : (
                                  <span className="text-charcoal/70">{lead.property_title}</span>
                                )
                              ) : (
                                <span className="text-charcoal/50">-</span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-block px-2 py-1 text-xs ${
                                  lead.status === 'new'
                                    ? 'bg-blue-50 text-blue-700'
                                    : lead.status === 'contacted'
                                      ? 'bg-amber-50 text-amber-700'
                                      : lead.status === 'qualified'
                                        ? 'bg-purple-50 text-purple-700'
                                        : lead.status === 'converted'
                                          ? 'bg-green-50 text-green-700'
                                          : 'bg-red-50 text-red-700'
                                }`}
                              >
                                {lead.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-charcoal/70 text-sm">{formatDate(lead.created_at)}</td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(lead)}
                                className="text-charcoal hover:text-orange text-sm"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(lead)}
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
                  {editingId ? 'Edit Lead' : 'Add Lead'}
                </h2>
                <p className="text-charcoal/60 text-sm">Manage lead information and status.</p>
              </div>

              <hr className="border-light-clay" />

              <div>
                <label htmlFor="first_name" className="block text-sm text-charcoal/70 mb-2">
                  First Name
                </label>
                <input
                  id="first_name"
                  type="text"
                  value={form.first_name}
                  onChange={(e) => setForm((prev) => ({ ...prev, first_name: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="John"
                />
              </div>

              <div>
                <label htmlFor="last_name" className="block text-sm text-charcoal/70 mb-2">
                  Last Name
                </label>
                <input
                  id="last_name"
                  type="text"
                  value={form.last_name}
                  onChange={(e) => setForm((prev) => ({ ...prev, last_name: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-charcoal/70 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm text-charcoal/70 mb-2">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="property_title" className="block text-sm text-charcoal/70 mb-2">
                  Property Interest
                </label>
                <input
                  id="property_title"
                  type="text"
                  value={form.property_title}
                  onChange={(e) => setForm((prev) => ({ ...prev, property_title: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="Property name or description"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm text-charcoal/70 mb-2">
                  Interest Type
                </label>
                <input
                  id="interest"
                  type="text"
                  value={form.interest}
                  onChange={(e) => setForm((prev) => ({ ...prev, interest: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="e.g., Purchase, Lease, Investment"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-charcoal/70 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="Lead message or inquiry..."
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
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as Lead['status'] }))}
                    className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="source" className="block text-sm text-charcoal/70 mb-2">
                    Source
                  </label>
                  <select
                    id="source"
                    value={form.source}
                    onChange={(e) => setForm((prev) => ({ ...prev, source: e.target.value }))}
                    className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  >
                    <option value="website">Website</option>
                    <option value="phone">Phone</option>
                    <option value="email">Email</option>
                    <option value="referral">Referral</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm text-charcoal/70 mb-2">
                  Notes
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                  placeholder="Internal notes about this lead..."
                />
              </div>

              <hr className="border-light-clay" />

              <div className="flex flex-col gap-2">
                <button type="submit" className="btn-primary w-full" disabled={isSaving}>
                  {isSaving ? 'Saving...' : editingId ? 'Update Lead' : 'Add Lead'}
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
