import Link from 'next/link';
import { getTeamMemberById } from '@/lib/team';
import { TeamMemberForm } from '@/components/admin/TeamMemberForm';
import { notFound } from 'next/navigation';

interface EditTeamMemberPageProps {
  params: Promise<{ id: string }>;
}

export const metadata = {
  title: 'Edit Team Member | Canterra Admin',
  description: 'Edit team member information.',
};

export default async function EditTeamMemberPage({ params }: EditTeamMemberPageProps) {
  const { id } = await params;
  const teamMember = await getTeamMemberById(id);

  if (!teamMember) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-light-clay/30 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow-md min-h-screen p-8 sticky top-0 overflow-y-auto">
        <div className="mb-8">
          <Link href="/admin" className="text-orange text-sm font-medium tracking-wider uppercase mb-3 block hover:text-orange/80">
            ← Dashboard
          </Link>
          <h2 className="text-charcoal text-xl font-medium mb-1">Team</h2>
          <p className="text-charcoal/60 text-sm">Edit Member</p>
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
        </nav>

        <Link href="/admin/team" className="text-orange hover:text-orange/80 text-sm">
          ← Back to Team
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1 px-8 py-8">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-charcoal text-3xl mb-2">Edit Team Member</h1>
            <p className="text-charcoal/60">Update {teamMember.name}'s profile</p>
          </div>

          {/* Form */}
          <div className="bg-white p-6 md:p-8 shadow-md max-w-2xl">
            <TeamMemberForm initialData={teamMember} isEdit={true} />
          </div>
        </div>
      </div>
    </main>
  );
}
