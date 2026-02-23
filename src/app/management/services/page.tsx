'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalized } from '@/lib/i18n';
import { getServices, type Service } from '@/lib/services';
import { getServicesPagePublic, type CMSServicesPage } from '@/lib/cms';

const fallbackServices = [
    {
      id: 'residential',
      title: 'Residential Management',
      desc: 'Complete care for luxury homes, apartments, and residential complexes with personalized attention to every detail.',
      features: [
        'Tenant screening and placement',
        'Rent collection and financial management',
        'Regular property inspections',
        'Maintenance coordination',
        '24/7 emergency response',
        'Lease administration',
      ],
    },
    {
      id: 'commercial',
      title: 'Commercial Properties',
      desc: 'Strategic management of office buildings, retail spaces, and mixed-use developments to maximize value and tenant satisfaction.',
      features: [
        'Lease negotiation and renewal',
        'Tenant relationship management',
        'Building systems oversight',
        'Vendor management',
        'Budget planning and control',
        'Regulatory compliance',
      ],
    },
    {
      id: 'asset',
      title: 'Asset Optimization',
      desc: 'Maximize your property value through strategic improvements, efficient operations, and data-driven decision making.',
      features: [
        'Capital improvement planning',
        'Energy efficiency optimization',
        'Market analysis and positioning',
        'Revenue enhancement strategies',
        'Cost reduction initiatives',
        'Performance benchmarking',
      ],
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Repairs',
      desc: 'Proactive maintenance programs and rapid response to keep properties in pristine condition year-round.',
      features: [
        'Preventive maintenance programs',
        'Emergency repair services',
        'Vendor network management',
        'Quality assurance inspections',
        'Seasonal property care',
        'Renovation project management',
      ],
    },
    {
      id: 'financial',
      title: 'Financial Services',
      desc: 'Transparent, detailed financial management and reporting for complete peace of mind and informed decision-making.',
      features: [
        'Monthly financial statements',
        'Budget preparation and tracking',
        'Accounts payable/receivable',
        'Tax document preparation',
        'Investment analysis',
        'Owner portal access',
      ],
    },
    {
      id: 'consulting',
      title: 'Advisory & Consulting',
      desc: 'Expert guidance on property acquisitions, dispositions, and strategic planning to help you achieve your investment goals.',
      features: [
        'Due diligence support',
        'Market feasibility studies',
        'Portfolio optimization',
        'Transition management',
        'Risk assessment',
        'Strategic planning',
      ],
    },
  ];

export default function ServicesPage() {
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [services, setServices] = useState<any[]>([]);
  const [cmsData, setCmsData] = useState<CMSServicesPage | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      const [servicesData, cms] = await Promise.all([
        getServices(),
        getServicesPagePublic(),
      ]);
      
      const displayServices = servicesData.length
        ? servicesData.map((service: Service) => ({
            id: service.slug,
            title: service.title,
            title_ar: service.title_ar,
            desc: service.summary,
            desc_ar: service.summary_ar,
            features: service.features || [],
          }))
        : fallbackServices;
      
      setServices(displayServices);
      setCmsData(cms);
      setIsLoading(false);
    };
    
    loadContent();
  }, []);

  // Default values if CMS not populated
  const heroLabel = cmsData ? getLocalized(cmsData, 'hero_label', language) : 'Our Services';
  const heroTitle = cmsData ? getLocalized(cmsData, 'hero_title', language) : 'Comprehensive Management Solutions';
  const heroSubtitle = cmsData ? getLocalized(cmsData, 'hero_subtitle', language) : 'From daily operations to long-term strategic planning, we provide a full spectrum of property management services tailored to your unique needs.';
  const ctaTitle = cmsData ? getLocalized(cmsData, 'cta_title', language) : 'Ready to Get Started?';
  const ctaDescription = cmsData ? getLocalized(cmsData, 'cta_description', language) : 'Contact us today to discuss how our services can be tailored to meet your specific property management needs.';
  const ctaButtonText = cmsData ? getLocalized(cmsData, 'cta_button_text', language) : 'Request a Consultation';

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

        {/* Services List */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="space-y-16">
              {services.map((service, index) => (
                <div key={service.id} id={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">0{index + 1}</span>
                    <h2 className="text-charcoal text-3xl mb-4">{getLocalized(service, 'title', language)}</h2>
                    <p className="text-charcoal/60 mb-8 leading-relaxed">{getLocalized(service, 'desc', language)}</p>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature: string, featureIndex: number) => (
                        <li key={`feature-${featureIndex}`} className="flex items-start gap-3 text-charcoal/70 text-sm">
                          <svg className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className={`aspect-[4/3] bg-light-clay/50 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-charcoal/10 text-8xl font-light">0{index + 1}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-light-clay/30">
          <div className="container-custom text-center">
            <h2 className="text-charcoal mb-6">{ctaTitle}</h2>
            <p className="text-charcoal/60 max-w-2xl mx-auto mb-10">
              {ctaDescription}
            </p>
            <Link href="/management/contact" className="btn-primary">
              {ctaButtonText}
            </Link>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}
