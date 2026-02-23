'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getProjectById, updateProject, type Project } from '@/lib/projects';

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;
  const [isLoading, setIsLoading] = useState(true);
  const [project, setProject] = useState<Project | null>(null);

  const hasAdminAccess = async (userId: string) => {
    const { data: userRow } = await supabase
      .from('users')
      .select('id, is_active')
      .eq('id', userId)
      .maybeSingle();

    if (!userRow?.is_active) return false;

    const { data: roleRows } = await supabase
      .from('user_roles')
      .select('id, roles!inner(name)')
      .eq('user_id', userId)
      .eq('roles.name', 'admin');

    return Array.isArray(roleRows) && roleRows.length > 0;
  };

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user?.id;

      if (!userId) {
        router.replace('/admin/login');
        return;
      }

      const isAdmin = await hasAdminAccess(userId);
      if (!isAdmin) {
        await supabase.auth.signOut();
        router.replace('/admin/login');
        return;
      }

      const projectData = await getProjectById(projectId);
      if (!projectData) {
        router.replace('/admin/projects');
        return;
      }

      setProject(projectData);
      setIsLoading(false);
    };

    checkAuth();
  }, [router, projectId]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading...</p>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Project not found</p>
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
          <h2 className="text-charcoal text-xl font-medium mb-1">Projects</h2>
          <p className="text-charcoal/60 text-sm">Edit Project</p>
        </div>

        <nav className="space-y-2 mb-8 border-b border-light-clay pb-8">
          <Link href="/admin/projects" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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

        <Link href="/admin/projects" className="text-orange hover:text-orange/80 text-sm">
          ← Back to Projects
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1 px-8 py-8">
        <div className="container-custom max-w-4xl">
          <div className="mb-8">
            <h1 className="text-charcoal text-3xl mb-2">Edit Project</h1>
            <p className="text-charcoal/60">{project.title}</p>
          </div>

          <ProjectForm project={project} onSuccess={() => {
            router.push('/admin/projects');
            router.refresh();
          }} />
        </div>
      </div>
    </main>
  );
}

function ProjectForm({ project, onSuccess }: { project: Project; onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: project.title || '',
    title_ar: project.title_ar || '',
    type: project.type || ('Residential' as const),
    location: project.location || '',
    location_ar: project.location_ar || '',
    city: project.city || '',
    state: project.state || '',
    size: project.size || '',
    description: project.description || '',
    description_ar: project.description_ar || '',
    features: Array.isArray(project.features) ? project.features.join(', ') : '',
    year_completed: project.year_completed?.toString() || '',
    units: project.units?.toString() || '',
    sqft: project.sqft?.toString() || '',
    status: project.status || ('active' as const),
    featured: project.featured || false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const projectData = {
        title: formData.title,
        title_ar: formData.title_ar || undefined,
        type: formData.type as 'Residential' | 'Commercial' | 'Mixed-Use',
        location: formData.location,
        location_ar: formData.location_ar || undefined,
        city: formData.city,
        state: formData.state,
        size: formData.size,
        description: formData.description,
        description_ar: formData.description_ar || undefined,
        features: formData.features.split(',').map(f => f.trim()).filter(f => f.length > 0),
        year_completed: formData.year_completed ? parseInt(formData.year_completed) : undefined,
        units: formData.units ? parseInt(formData.units) : undefined,
        sqft: formData.sqft ? parseInt(formData.sqft) : undefined,
        status: formData.status as 'active' | 'inactive' | 'archived',
        featured: formData.featured,
      };

      const result = await updateProject(project.id, projectData);
      
      if (result) {
        onSuccess();
      } else {
        setError('Failed to update project. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md p-8 rounded-lg space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-charcoal font-medium mb-2">Project Title (English) *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., Downtown Residences"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Project Title (Arabic)</label>
          <input
            type="text"
            name="title_ar"
            value={formData.title_ar}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., مساكن وسط المدينة"
            dir="rtl"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Project Type *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
          >
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Mixed-Use">Mixed-Use</option>
          </select>
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Location (English) *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., Main Street, Downtown"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Location (Arabic)</label>
          <input
            type="text"
            name="location_ar"
            value={formData.location_ar}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., الشارع الرئيسي، وسط المدينة"
            dir="rtl"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., Dubai"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">State/Region *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., UAE"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Size *</label>
          <input
            type="text"
            name="size"
            value={formData.size}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., 50,000 sqft"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Year Completed</label>
          <input
            type="number"
            name="year_completed"
            value={formData.year_completed}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., 2024"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Number of Units</label>
          <input
            type="number"
            name="units"
            value={formData.units}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., 150"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Square Feet (sqft)</label>
          <input
            type="number"
            name="sqft"
            value={formData.sqft}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
            placeholder="e.g., 50000"
          />
        </div>

        <div>
          <label className="block text-charcoal font-medium mb-2">Status *</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="w-4 h-4 rounded border-light-clay"
            />
            <span className="ml-3 text-charcoal font-medium">Featured Project</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-charcoal font-medium mb-2">Description (English) *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
          placeholder="Describe the project..."
        />
      </div>

      <div>
        <label className="block text-charcoal font-medium mb-2">Description (Arabic)</label>
        <textarea
          name="description_ar"
          value={formData.description_ar}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
          placeholder="صف المشروع..."
          dir="rtl"
        />
      </div>

      <div>
        <label className="block text-charcoal font-medium mb-2">Features</label>
        <textarea
          name="features"
          value={formData.features}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-light-clay rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
          placeholder="Enter features separated by commas (e.g., Swimming Pool, Gym, Parking)"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-orange text-white rounded-lg font-medium hover:bg-orange/90 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Updating...' : 'Update Project'}
        </button>
        <Link
          href="/admin/projects"
          className="px-6 py-2 border border-light-clay text-charcoal rounded-lg font-medium hover:bg-light-clay/30 transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}