import { Suspense } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { getTeamMembers, getDepartments } from '@/lib/team';
import { TeamFilter } from '@/components/team/TeamFilter';

export const metadata = {
  title: 'Our Team | Canterra Properties',
  description: 'Meet the dedicated team of professionals at Canterra Properties committed to excellence in real estate.',
};

interface TeamPageProps {
  searchParams: Promise<{
    department?: string;
  }>;
}

async function TeamGrid({ searchParams }: TeamPageProps) {
  const params = await searchParams;
  const department = params.department;
  
  let teamMembers = await getTeamMembers();
  
  if (department && department !== 'All') {
    teamMembers = teamMembers.filter(member => member.department === department);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {teamMembers.length > 0 ? (
        teamMembers.map((member) => (
          <div key={member.id} className="group">
            {/* Image */}
            <div className="aspect-[3/4] bg-light-clay mb-6 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <FourCsIcon className="w-24 h-24 text-charcoal/10" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-charcoal text-lg font-medium mb-1 group-hover:text-orange transition-colors duration-300">
              {member.name}
            </h3>
            <p className="text-orange text-sm font-medium mb-3">{member.title}</p>
            
            {member.department && (
              <p className="text-charcoal/60 text-sm mb-4">{member.department}</p>
            )}

            {member.bio && (
              <p className="text-charcoal/60 text-sm leading-relaxed mb-4">
                {member.bio.substring(0, 100)}...
              </p>
            )}

            {member.specialties && member.specialties.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {member.specialties.slice(0, 2).map((specialty, idx) => (
                  <span key={idx} className="text-xs bg-orange/10 text-orange px-2 py-1">
                    {specialty}
                  </span>
                ))}
              </div>
            )}

            {/* Contact */}
            <div className="flex flex-col gap-2 text-sm">
              <a href={`mailto:${member.email}`} className="text-charcoal/60 hover:text-orange transition-colors">
                {member.email}
              </a>
              {member.phone && (
                <a href={`tel:${member.phone}`} className="text-charcoal/60 hover:text-orange transition-colors">
                  {member.phone}
                </a>
              )}
              {member.linkedin_url && (
                <a
                  href={member.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange hover:text-charcoal transition-colors font-medium text-sm"
                >
                  LinkedIn Profile
                </a>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <p className="text-charcoal/60">No team members found for this department.</p>
        </div>
      )}
    </div>
  );
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const departments = await getDepartments();

  return (
    <>
      <Navigation variant="properties" />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Team</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Dedicated Professionals
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Meet the talented team of experts committed to delivering excellence in real estate management and development.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        {departments.length > 0 && (
          <section className="py-8 bg-white border-b border-light-clay">
            <div className="container-custom">
              <TeamFilter departments={departments} />
            </div>
          </section>
        )}

        {/* Team Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="aspect-[3/4] bg-light-clay mb-6" />
                      <div className="h-4 bg-light-clay w-3/4 mb-2" />
                      <div className="h-3 bg-light-clay w-1/2" />
                    </div>
                  ))}
                </div>
              }
            >
              <TeamGrid searchParams={searchParams} />
            </Suspense>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-charcoal">
          <div className="container-custom text-center">
            <h2 className="text-white mb-6">Ready to Work with Our Team?</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-10">
              Contact us today to discuss your real estate needs with our expert professionals.
            </p>
            <Link href="/properties/contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
