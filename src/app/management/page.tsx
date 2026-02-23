'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalized } from '@/lib/i18n';
import { getManagementPagePublic, type CMSManagementPage } from '@/lib/cms';
import { getServices, type Service } from '@/lib/services';

export default function ManagementHome() {
  const { language } = useLanguage();
  const [cmsData, setCmsData] = useState<CMSManagementPage | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      const [cmsPageData, servicesData] = await Promise.all([
        getManagementPagePublic(),
        getServices(),
      ]);
      setCmsData(cmsPageData);
      setServices(servicesData);
      setIsLoading(false);
    };
    loadContent();
  }, []);
  const stats = [
    { value: cmsData ? getLocalized(cmsData, 'stat1_value', language) : '150+', label: cmsData ? getLocalized(cmsData, 'stat1_label', language) : 'Properties Managed' },
    { value: cmsData ? getLocalized(cmsData, 'stat2_value', language) : '98%', label: cmsData ? getLocalized(cmsData, 'stat2_label', language) : 'Client Retention' },
    { value: cmsData ? getLocalized(cmsData, 'stat3_value', language) : '24/7', label: cmsData ? getLocalized(cmsData, 'stat3_label', language) : 'Support Available' },
    { value: cmsData ? getLocalized(cmsData, 'stat4_value', language) : '15+', label: cmsData ? getLocalized(cmsData, 'stat4_label', language) : 'Years Experience' },
  ];

  const getServiceIcon = (serviceTitle: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'residential': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      'commercial': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      'asset': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      'tenant': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      'maintenance': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      'financial': (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    };

    const lowerTitle = serviceTitle.toLowerCase();
    for (const key in iconMap) {
      if (lowerTitle.includes(key)) {
        return iconMap[key];
      }
    }

    // Default icon
    return (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  };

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
        {/* Hero Section */}
        <section className="min-h-[80vh] bg-charcoal flex items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal to-charcoal-light/30" />
          
          <div className="container-custom relative z-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-8">
                <FourCsIcon className="w-12 h-12 text-orange" />
                <span className="text-white/60 text-sm tracking-wider uppercase">{cmsData ? getLocalized(cmsData, 'hero_label', language) : 'Canterra Management'}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                {cmsData ? getLocalized(cmsData, 'hero_title', language) : 'Quiet Confidence in Property Management'}
              </h1>
              
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                {cmsData ? getLocalized(cmsData, 'hero_subtitle', language) : 'We deliver tailored experiences and personal service that reflects our commitment to excellence. Every property under our care receives meticulous attention to detail.'}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/management/services" className="btn-primary text-center">
                  {cmsData ? getLocalized(cmsData, 'hero_cta_primary', language) : 'Our Services'}
                </Link>
                <Link href="/management/contact" className="btn-secondary border-white/30 text-white hover:bg-white hover:text-charcoal text-center">
                  {cmsData ? getLocalized(cmsData, 'hero_cta_secondary', language) : 'Get in Touch'}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">{cmsData ? getLocalized(cmsData, 'services_label', language) : 'What We Do'}</span>
              <h2 className="text-charcoal mb-6">{cmsData ? getLocalized(cmsData, 'services_title', language) : 'Comprehensive Management Solutions'}</h2>
              <p className="text-charcoal/60">
                {cmsData ? getLocalized(cmsData, 'services_description', language) : 'From residential estates to commercial portfolios, we provide end-to-end management services tailored to your unique requirements.'}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.length > 0 ? (
                services.map((service) => (
                  <div key={service.id} className="group border border-light-clay p-8 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                    <div className="text-charcoal group-hover:text-orange transition-colors duration-300 mb-6">
                      {getServiceIcon(service.title)}
                    </div>
                    <h3 className="text-charcoal text-xl mb-3">
                      {language === 'ar' && service.title_ar ? service.title_ar : service.title}
                    </h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      {language === 'ar' && service.summary_ar ? service.summary_ar : service.summary}
                    </p>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-charcoal/60">No services available</div>
              )}
            </div>
            
            <div className="text-center mt-12">
              <Link href="/management/services" className="btn-secondary">
                {cmsData ? getLocalized(cmsData, 'services_cta_text', language) : 'View All Services'}
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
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

        {/* Featured Projects */}
        <section className="section-padding bg-light-clay/30">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">{cmsData ? getLocalized(cmsData, 'portfolio_label', language) : 'Portfolio'}</span>
                <h2 className="text-charcoal">{cmsData ? getLocalized(cmsData, 'portfolio_title', language) : 'Featured Projects'}</h2>
              </div>
              <Link href="/management/projects" className="text-charcoal hover:text-orange transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
                {cmsData ? getLocalized(cmsData, 'portfolio_link_text', language) : 'View All Projects'}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'The Meridian Tower', type: 'Commercial', location: 'Manhattan, NY' },
                { title: 'Parkview Residences', type: 'Residential', location: 'Brooklyn, NY' },
                { title: 'Harbor Point Complex', type: 'Mixed-Use', location: 'Jersey City, NJ' },
              ].map((project) => (
                <Link key={project.title} href="/management/projects" className="group">
                  <div className="aspect-[4/3] bg-charcoal/10 mb-4 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                      <FourCsIcon className="w-16 h-16 text-charcoal/20" />
                    </div>
                  </div>
                  <span className="text-orange text-xs tracking-wider uppercase">{project.type}</span>
                  <h3 className="text-charcoal text-lg mt-1 group-hover:text-orange transition-colors duration-300">{project.title}</h3>
                  <p className="text-charcoal/50 text-sm">{project.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="bg-charcoal p-12 md:p-16 text-center">
              <h2 className="text-white mb-6">{cmsData ? getLocalized(cmsData, 'cta_title', language) : 'Ready to Experience Excellence?'}</h2>
              <p className="text-white/60 max-w-2xl mx-auto mb-10">
                {cmsData ? getLocalized(cmsData, 'cta_description', language) : 'Discover how Canterra Management can transform your property experience with our tailored services and dedicated team.'}
              </p>
              <Link href="/management/contact" className="btn-primary">
                {cmsData ? getLocalized(cmsData, 'cta_button_text', language) : 'Schedule a Consultation'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}
