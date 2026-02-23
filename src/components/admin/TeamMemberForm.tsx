'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TeamMember } from '@/lib/team';
import { supabase } from '@/lib/supabaseClient';

interface TeamMemberFormProps {
  initialData?: TeamMember;
  isEdit?: boolean;
}

export function TeamMemberForm({ initialData, isEdit = false }: TeamMemberFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    name_ar: initialData?.name_ar || '',
    title: initialData?.title || '',
    title_ar: initialData?.title_ar || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    bio: initialData?.bio || '',
    bio_ar: initialData?.bio_ar || '',
    department: initialData?.department || '',
    department_ar: initialData?.department_ar || '',
    specialties: (initialData?.specialties || []).join(', '),
    specialties_ar: (initialData?.specialties_ar || []).join(', '),
    years_experience: initialData?.years_experience || '',
    linkedin_url: initialData?.linkedin_url || '',
    image_url: initialData?.image_url || '',
    featured: initialData?.featured || false,
    display_order: initialData?.display_order || 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, type } = e.target;
    const value = type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const submitData = {
        name: formData.name,
        name_ar: formData.name_ar || null,
        title: formData.title,
        title_ar: formData.title_ar || null,
        email: formData.email,
        phone: formData.phone || null,
        bio: formData.bio || null,
        bio_ar: formData.bio_ar || null,
        image_url: formData.image_url || null,
        department: formData.department || null,
        department_ar: formData.department_ar || null,
        specialties: formData.specialties ? formData.specialties.split(',').map(s => s.trim()) : null,
        specialties_ar: formData.specialties_ar ? formData.specialties_ar.split(',').map(s => s.trim()) : null,
        years_experience: formData.years_experience ? parseInt(formData.years_experience as string) : null,
        linkedin_url: formData.linkedin_url || null,
        featured: formData.featured,
        display_order: parseInt(String(formData.display_order)) || 0,
        status: 'active' as const,
      };

      console.log('[TeamMemberForm] Submitting data:', JSON.stringify(submitData, null, 2));

      const endpoint = isEdit ? `/api/team/${initialData?.id}` : '/api/team';
      const method = isEdit ? 'PUT' : 'POST';

      console.log(`[TeamMemberForm] ${method} ${endpoint}`);

      // Get the session to include auth token
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      console.log('[TeamMemberForm] Auth token available:', !!token);

      const response = await fetch(endpoint, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify(submitData),
      });

      console.log(`[TeamMemberForm] Response status:`, response.status);

      if (!response.ok) {
        const data = await response.json();
        console.error('[TeamMemberForm] Error response:', data);
        throw new Error(data.error || `Failed to ${isEdit ? 'update' : 'create'} team member`);
      }

      const responseData = await response.json();
      console.log('[TeamMemberForm] Success! Response:', JSON.stringify(responseData, null, 2));

      router.push('/admin/team');
      router.refresh();
    } catch (err) {
      console.error('[TeamMemberForm] Error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="name_ar" className="block text-sm font-medium text-charcoal mb-2">
              Full Name (Arabic)
            </label>
            <input
              type="text"
              id="name_ar"
              name="name_ar"
              value={formData.name_ar}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="جون دو"
              dir="rtl"
            />
          </div>
        </div>

        {/* Title Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-charcoal mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="Senior Manager"
            />
          </div>
          <div>
            <label htmlFor="title_ar" className="block text-sm font-medium text-charcoal mb-2">
              Title (Arabic)
            </label>
            <input
              type="text"
              id="title_ar"
              name="title_ar"
              value={formData.title_ar}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="مدير أول"
              dir="rtl"
            />
          </div>
        </div>

        {/* Email and Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>

        {/* Department Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-charcoal mb-2">
              Department
            </label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="Sales"
            />
          </div>
          <div>
            <label htmlFor="department_ar" className="block text-sm font-medium text-charcoal mb-2">
              Department (Arabic)
            </label>
            <input
              type="text"
              id="department_ar"
              name="department_ar"
              value={formData.department_ar}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="المبيعات"
              dir="rtl"
            />
          </div>
        </div>

        {/* Bio Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-charcoal mb-2">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="Tell us about this team member..."
            />
          </div>
          <div>
            <label htmlFor="bio_ar" className="block text-sm font-medium text-charcoal mb-2">
              Bio (Arabic)
            </label>
            <textarea
              id="bio_ar"
              name="bio_ar"
              value={formData.bio_ar}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="أخبرنا عن هذا عضو الفريق..."
              dir="rtl"
            />
          </div>
        </div>

        {/* Specialties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="specialties" className="block text-sm font-medium text-charcoal mb-2">
              Specialties (comma-separated)
            </label>
            <input
              type="text"
              id="specialties"
              name="specialties"
              value={formData.specialties}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="Real Estate, Project Management, Sales"
            />
          </div>
          <div>
            <label htmlFor="specialties_ar" className="block text-sm font-medium text-charcoal mb-2">
              Specialties (Arabic, comma-separated)
            </label>
            <input
              type="text"
              id="specialties_ar"
              name="specialties_ar"
              value={formData.specialties_ar}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="العقارات، إدارة المشاريع، البيع"
              dir="rtl"
            />
          </div>
        </div>

        {/* Years Experience and LinkedIn */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="years_experience" className="block text-sm font-medium text-charcoal mb-2">
              Years of Experience
            </label>
            <input
              type="number"
              id="years_experience"
              name="years_experience"
              value={formData.years_experience}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="10"
              min="0"
            />
          </div>
          <div>
            <label htmlFor="linkedin_url" className="block text-sm font-medium text-charcoal mb-2">
              LinkedIn Profile URL
            </label>
            <input
              type="url"
              id="linkedin_url"
              name="linkedin_url"
              value={formData.linkedin_url}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="https://linkedin.com/in/johndoe"
            />
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="image_url" className="block text-sm font-medium text-charcoal mb-2">
            Image URL
          </label>
          <input
            type="url"
            id="image_url"
            name="image_url"
            value={formData.image_url}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {/* Display Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="display_order" className="block text-sm font-medium text-charcoal mb-2">
              Display Order
            </label>
            <input
              type="number"
              id="display_order"
              name="display_order"
              value={formData.display_order}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors"
              placeholder="0"
              min="0"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-3 text-charcoal font-medium cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="w-5 h-5 cursor-pointer"
              />
              Featured Member
            </label>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-charcoal text-white px-6 py-3 hover:bg-charcoal/90 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : isEdit ? 'Update Team Member' : 'Create Team Member'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="bg-light-clay text-charcoal px-6 py-3 hover:bg-light-clay/80 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
