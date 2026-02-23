'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getProjects, deleteProject, type Project } from '@/lib/projects';

export default function AdminProjectsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('all');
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

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  useEffect(() => {
    const loadAdmin = async () => {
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

      await loadProjects();
      setIsLoading(false);
    };

    loadAdmin();
  }, [router]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    const success = await deleteProject(id);
    if (success) {
      setProjects(projects.filter((p) => p.id !== id));
    } else {
      alert('Failed to delete project. Please try again.');
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === 'all' || project.type === filter;
    const matchesSearch =
      !searchQuery ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-light-clay/30 flex items-center justify-center">
        <p className="text-charcoal/60">Loading...</p>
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
          <p className="text-charcoal/60 text-sm">Project Management</p>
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
          <Link href="/admin/blog" className="block px-4 py-3 rounded text-charcoal hover:bg-light-clay/30 transition-colors">
            Blog Posts
          </Link>
        </nav>

        <div className="space-y-2 mb-8">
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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-charcoal text-3xl mb-2">Projects Management</h1>
              <p className="text-charcoal/60">Add, edit, and organize management projects.</p>
            </div>
            <Link href="/admin/projects/new" className="btn-primary whitespace-nowrap">
              + Add New Project
            </Link>
          </div>

          {/* Filters */}
          <div className="bg-white p-6 shadow-md mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="search" className="block text-sm text-charcoal/70 mb-2">
                  Search Projects
                </label>
                <input
                  type="text"
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, location, or city..."
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="filter" className="block text-sm text-charcoal/70 mb-2">
                  Filter by Type
                </label>
                <select
                  id="filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full px-4 py-2 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300"
                >
                  <option value="all">All Types</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Mixed-Use">Mixed-Use</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 shadow-md">
              <p className="text-charcoal/60 text-sm mb-1">Total Projects</p>
              <p className="text-charcoal text-2xl font-light">{projects.length}</p>
            </div>
            <div className="bg-white p-4 shadow-md">
              <p className="text-charcoal/60 text-sm mb-1">Residential</p>
              <p className="text-charcoal text-2xl font-light">
                {projects.filter((p) => p.type === 'Residential').length}
              </p>
            </div>
            <div className="bg-white p-4 shadow-md">
              <p className="text-charcoal/60 text-sm mb-1">Commercial</p>
              <p className="text-charcoal text-2xl font-light">
                {projects.filter((p) => p.type === 'Commercial').length}
              </p>
            </div>
            <div className="bg-white p-4 shadow-md">
              <p className="text-charcoal/60 text-sm mb-1">Featured</p>
              <p className="text-charcoal text-2xl font-light">
                {projects.filter((p) => p.featured).length}
              </p>
            </div>
          </div>

          {/* Projects List */}
          <div className="bg-white shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-light-clay/30">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                      Project
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-charcoal uppercase tracking-wider">
                      Size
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
                  {filteredProjects.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-charcoal/60">
                        No projects found. {searchQuery || filter !== 'all' ? 'Try adjusting your filters.' : 'Add your first project to get started.'}
                      </td>
                    </tr>
                  ) : (
                    filteredProjects.map((project) => (
                      <tr key={project.id} className="hover:bg-light-clay/10 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-charcoal font-medium">{project.title}</p>
                            {project.featured && (
                              <span className="inline-block mt-1 px-2 py-1 bg-orange/10 text-orange text-xs">
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-charcoal/70 text-sm">{project.type}</td>
                        <td className="px-6 py-4 text-charcoal/70 text-sm">
                          {project.city}, {project.state}
                        </td>
                        <td className="px-6 py-4 text-charcoal/70 text-sm">{project.size}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-2 py-1 text-xs ${
                              project.status === 'active'
                                ? 'bg-green-50 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {project.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Link
                            href={`/admin/projects/edit/${project.id}`}
                            className="text-charcoal hover:text-orange text-sm"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(project.id, project.title)}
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
      </div>
    </main>
  );
}
