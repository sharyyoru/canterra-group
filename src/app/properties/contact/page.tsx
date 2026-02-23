import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { LeadForm } from '@/components/shared/LeadForm';
import { getPropertiesContactCMS } from '@/lib/cms';

export const metadata = {
  title: 'Contact Us | Canterra Properties',
  description: 'Get in touch with Canterra Properties for exceptional residential and commercial real estate opportunities.',
};

export default async function ContactPage() {
  const cmsContent = await getPropertiesContactCMS();

  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">
                {cmsContent?.hero_badge || 'Contact Us'}
              </span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                {cmsContent?.hero_title || "Let's Find Your Perfect Property"}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                {cmsContent?.hero_description || "Whether you're buying, selling, or simply exploring options, our team is ready to assist you in finding the perfect property."}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <h2 className="text-charcoal text-2xl mb-8">
                  {cmsContent?.section_title || 'Get in Touch'}
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">
                      {cmsContent?.office_title || 'Sales Office'}
                    </h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed whitespace-pre-line">
                      {cmsContent?.office_address || '123 Architecture Avenue\nSuite 500\nNew York, NY 10001'}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">
                      {cmsContent?.phone_title || 'Phone'}
                    </h3>
                    <p className="text-charcoal/60 text-sm">
                      Sales: {cmsContent?.phone_sales || '+1 (555) 123-4567'}<br />
                      General: {cmsContent?.phone_general || '+1 (555) 123-4568'}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">
                      {cmsContent?.email_title || 'Email'}
                    </h3>
                    <p className="text-charcoal/60 text-sm">
                      Sales: {cmsContent?.email_sales || 'sales@canterraproperties.com'}<br />
                      Info: {cmsContent?.email_info || 'info@canterraproperties.com'}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">
                      {cmsContent?.hours_title || 'Office Hours'}
                    </h3>
                    <p className="text-charcoal/60 text-sm">
                      {cmsContent?.hours_weekday || 'Monday - Friday: 9:00 AM - 7:00 PM'}<br />
                      {cmsContent?.hours_saturday || 'Saturday: 10:00 AM - 5:00 PM'}<br />
                      {cmsContent?.hours_sunday || 'Sunday: By Appointment'}
                    </p>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-light-clay">
                  <h3 className="text-charcoal font-medium mb-4">
                    {cmsContent?.viewing_title || 'Private Viewings'}
                  </h3>
                  <p className="text-charcoal/60 text-sm mb-4">
                    {cmsContent?.viewing_description || 'Schedule a private viewing of any property at your convenience. Our team will arrange everything.'}
                  </p>
                </div>
              </div>
              
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-light-clay/20 p-8 md:p-12">
                  <h2 className="text-charcoal text-2xl mb-2">
                    {cmsContent?.form_title || 'Send Us a Message'}
                  </h2>
                  <p className="text-charcoal/60 text-sm mb-8">
                    {cmsContent?.form_description || 'Tell us about your property requirements and a member of our team will be in touch within 24 hours.'}
                  </p>
                  <LeadForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="h-96 bg-light-clay relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-12 h-12 text-charcoal/20 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-charcoal/40 text-sm">Interactive Map</p>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
