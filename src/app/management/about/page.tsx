'use client';

import { useEffect, useState } from 'react';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalized } from '@/lib/i18n';
import { getAboutPagePublic, type CMSAboutPage } from '@/lib/cms';

export default function AboutPage() {
  const { language } = useLanguage();
  const [aboutPage, setAboutPage] = useState<CMSAboutPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      const content = await getAboutPagePublic();
      setAboutPage(content);
      setIsLoading(false);
    };

    loadContent();
  }, []);

  if (isLoading || !aboutPage) {
    return (
      <>
        <Navigation variant="management" />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center">Loading...</div>
        </main>
        <Footer variant="management" />
      </>
    );
  }

  const defaultValues = [
    {
      title: 'Quality',
      title_ar: 'الجودة',
      description: 'We maintain the highest standards in every property we manage',
    },
    {
      title: 'Care',
      title_ar: 'الرعاية',
      description: 'We genuinely care about our clients\' success and satisfaction',
    },
    {
      title: 'Accountability',
      title_ar: 'المسؤولية',
      description: 'We take responsibility for our actions and results',
    },
    {
      title: 'Innovation',
      title_ar: 'الابتكار',
      description: 'We embrace modern solutions to improve property management',
    },
  ];

  const values = aboutPage?.values_data && aboutPage.values_data.length > 0 
    ? aboutPage.values_data 
    : defaultValues;

  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">About Us</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                {aboutPage ? getLocalized(aboutPage, 'hero_title', language) : 'About Us'}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                {aboutPage ? getLocalized(aboutPage, 'hero_subtitle', language) : ''}
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                  {aboutPage ? getLocalized(aboutPage, 'story_title', language) : 'Our Story'}
                </span>
                <h2 className="text-charcoal mb-6">{aboutPage ? getLocalized(aboutPage, 'story_heading', language) : ''}</h2>
                <p className="text-charcoal/60 mb-6">
                  {aboutPage ? getLocalized(aboutPage, 'story_paragraph_1', language) : ''}
                </p>
                <p className="text-charcoal/60 mb-6">
                  {aboutPage ? getLocalized(aboutPage, 'story_paragraph_2', language) : ''}
                </p>
                <p className="text-charcoal/60">
                  {aboutPage ? getLocalized(aboutPage, 'story_paragraph_3', language) : ''}
                </p>
              </div>
              
              <div className="relative">
                <div className="aspect-square bg-light-clay relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FourCsIcon className="w-48 h-48 text-charcoal/10" />
                  </div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-orange/10" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-light-clay/30">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                {aboutPage ? getLocalized(aboutPage, 'mission_title', language) : 'Our Values'}
              </span>
              <h2 className="text-charcoal mb-6">{aboutPage ? getLocalized(aboutPage, 'mission_subtitle', language) : ''}</h2>
              <p className="text-charcoal/60">
                {aboutPage ? getLocalized(aboutPage, 'mission_description', language) : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-white p-10 border-l-4 border-orange">
                  <h3 className="text-charcoal text-2xl mb-4">
                    {getLocalized(value as any, 'title', language)}
                  </h3>
                  <p className="text-charcoal/60 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                {aboutPage ? getLocalized(aboutPage, 'expertise_title', language) : 'Expertise'}
              </span>
              <h2 className="text-charcoal mb-6">Proven Track Record</h2>
              <p className="text-charcoal/60 text-lg">
                {aboutPage ? getLocalized(aboutPage, 'expertise_subtitle', language) : ''}
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                {aboutPage ? getLocalized(aboutPage, 'why_title', language) : 'Why Us'}
              </span>
              <h2 className="text-charcoal mb-6">{aboutPage ? getLocalized(aboutPage, 'why_subtitle', language) : ''}</h2>
            </div>
          </div>
        </section>

      </main>

      <Footer variant="management" />
    </>
  );
}
