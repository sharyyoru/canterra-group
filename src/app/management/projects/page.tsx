'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalized } from '@/lib/i18n';
import { getProjects, getProjectTypes, filterProjects } from '@/lib/projects';
import { ProjectTypeFilter } from '@/components/management/ProjectTypeFilter';
import { getProjectsPagePublic, type CMSProjectsPage } from '@/lib/cms';

function ProjectsContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type');
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [projectTypes, setProjectTypes] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [cmsData, setCmsData] = useState<CMSProjectsPage | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      const [types, projectsData, cms] = await Promise.all([
        getProjectTypes(),
        type && type !== 'All'
          ? filterProjects({ type, status: 'active' })
          : getProjects(),
        getProjectsPagePublic(),
      ]);
      
      setProjectTypes(types);
      setProjects(projectsData);
      setCmsData(cms);
      setIsLoading(false);
    };

    loadContent();
  }, [type]);

  // Default values if CMS not populated
  const heroLabel = cmsData ? getLocalized(cmsData, 'hero_label', language) : 'Our Portfolio';
  const heroTitle = cmsData ? getLocalized(cmsData, 'hero_title', language) : 'Architectural Excellence in Management';
  const heroSubtitle = cmsData ? getLocalized(cmsData, 'hero_subtitle', language) : 'Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.';
  
  const stats = [
    { value: cmsData ? getLocalized(cmsData, 'stat1_value', language) : '2.5M+', label: cmsData ? getLocalized(cmsData, 'stat1_label', language) : 'Square Feet Managed' },
    { value: cmsData ? getLocalized(cmsData, 'stat2_value', language) : '150+', label: cmsData ? getLocalized(cmsData, 'stat2_label', language) : 'Properties' },
    { value: cmsData ? getLocalized(cmsData, 'stat3_value', language) : '5,000+', label: cmsData ? getLocalized(cmsData, 'stat3_label', language) : 'Tenants Served' },
    { value: cmsData ? getLocalized(cmsData, 'stat4_value', language) : '98%', label: cmsData ? getLocalized(cmsData, 'stat4_label', language) : 'Occupancy Rate' },
  ];

  if (isLoading) {
    return (
      <>
        <Navigation variant="management" />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center text-charcoal/60">Loading...</div>
        </main>
        <Footer variant="management" />
      </>
    );
  }
  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">{heroLabel}</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                {heroTitle}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                {heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-white border-b border-light-clay">
          <div className="container-custom">
            <ProjectTypeFilter types={projectTypes} />
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.length > 0 ? (
                projects.map((project) => (
                  <article key={project.id} className="group cursor-pointer">
                    <div className="aspect-[4/3] bg-light-clay mb-6 overflow-hidden relative">
                      <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                        <FourCsIcon className="w-20 h-20 text-charcoal/10 group-hover:text-charcoal/20 transition-colors duration-300" />
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-orange text-white text-xs px-3 py-1 tracking-wider uppercase">
                          {project.type}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-charcoal text-xl mb-2 group-hover:text-orange transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <div className="flex items-center gap-4 text-charcoal/50 text-sm mb-3">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {project.location}
                      </span>
                      <span>{project.size}</span>
                    </div>
                    
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </article>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-charcoal/60">No projects found for the selected filter.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-charcoal">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl text-orange font-light mb-2">{stat.value}</div>
                  <div className="text-white/50 text-sm tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={
      <>
        <Navigation variant="management" />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center text-charcoal/60">Loading...</div>
        </main>
        <Footer variant="management" />
      </>
    }>
      <ProjectsContent />
    </Suspense>
  );
}
