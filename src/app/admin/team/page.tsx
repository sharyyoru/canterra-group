import Link from 'next/link';
import { getTeamMembers, deleteTeamMember } from '@/lib/team';
import { supabase } from '@/lib/supabaseClient';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Team Management | Canterra Admin',
  description: 'Manage team members and their information.',
};

export default async function TeamManagementPage() {
  const teamMembers = await getTeamMembers();

  return (
    <main className="min-h-screen bg-light-clay/30 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block hover:text-orange/80">
            ← Dashboard
          </Link>
          <h2 className="text-charcoal text-xl font-medium mb-1">Team</h2>
          <p className="text-charcoal/60 text-sm">Team Management</p>
        </div>

        <nav className="space-y-2 mb-8 border-b border-light-clay pb-8">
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
          <Link href="/admin/team" className="block px-4 py-3 rounded text-charcoal bg-orange/10 font-medium">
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

        <Link href="/admin/team/new" className="btn-primary w-full">
          + Add Team Member
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1 px-8 py-8">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-charcoal text-3xl mb-2">Team Management</h1>
            <p className="text-charcoal/60">Manage and organize your team members.</p>
          </div>

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-charcoal text-lg font-medium mb-1">All Members</h2>
              <p className="text-charcoal/60 text-sm">Manage and organize your team</p>
            </div>
            <Link
              href="/admin/team/new"
              className="bg-charcoal text-white px-6 py-3 hover:bg-charcoal/90 transition-colors"
            >
              Add Team Member
            </Link>
          </div>

          {/* Team Members Table */}
          <div className="bg-white shadow-md overflow-hidden">
        {teamMembers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light-clay/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-charcoal">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-charcoal">Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-charcoal">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-charcoal">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-charcoal">Featured</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-charcoal">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-clay">
                {teamMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-light-clay/10 transition-colors">
                    <td className="px-6 py-4 text-charcoal font-medium">{member.name}</td>
                    <td className="px-6 py-4 text-charcoal/70 text-sm">{member.title}</td>
                    <td className="px-6 py-4 text-charcoal/70 text-sm">{member.department || '-'}</td>
                    <td className="px-6 py-4 text-charcoal/70 text-sm">{member.email}</td>
                    <td className="px-6 py-4 text-center">
                      {member.featured ? (
                        <span className="inline-block bg-orange/10 text-orange text-xs px-2 py-1">Featured</span>
                      ) : (
                        <span className="text-charcoal/30 text-xs">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/team/edit/${member.id}`}
                        className="text-charcoal hover:text-orange transition-colors text-sm"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 px-6">
            <p className="text-charcoal/60 mb-4">No team members found</p>
            <Link
              href="/admin/team/new"
              className="text-orange hover:underline text-sm font-medium"
            >
              Add your first team member
            </Link>
          </div>
        )}
        </div>
        </div>
      </div>
    </main>
  );
}
