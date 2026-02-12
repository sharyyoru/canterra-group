import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { LeadForm } from '@/components/shared/LeadForm';

export const metadata = {
  title: 'Contact Us | Canterra Management',
  description: 'Get in touch with Canterra Management for professional property management services and consultations.',
};

export default function ContactPage() {
  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Contact Us</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Let&apos;s Discuss Your Property
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Whether you&apos;re looking for comprehensive management services or have questions about your property, our team is here to help.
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
                <h2 className="text-charcoal text-2xl mb-8">Get in Touch</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">Office Location</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      123 Architecture Avenue<br />
                      Suite 400<br />
                      New York, NY 10001
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">Phone</h3>
                    <p className="text-charcoal/60 text-sm">
                      Main: +1 (555) 123-4567<br />
                      Emergency: +1 (555) 123-4568
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">Email</h3>
                    <p className="text-charcoal/60 text-sm">
                      General: info@canterramanagement.com<br />
                      Support: support@canterramanagement.com
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-charcoal font-medium mb-2">Office Hours</h3>
                    <p className="text-charcoal/60 text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-light-clay">
                  <h3 className="text-charcoal font-medium mb-4">Emergency Support</h3>
                  <p className="text-charcoal/60 text-sm mb-4">
                    For urgent property emergencies outside business hours, our 24/7 emergency line is always available.
                  </p>
                  <a href="tel:+15551234568" className="text-orange font-medium text-sm hover:underline">
                    +1 (555) 123-4568
                  </a>
                </div>
              </div>
              
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-light-clay/20 p-8 md:p-12">
                  <h2 className="text-charcoal text-2xl mb-2">Send Us a Message</h2>
                  <p className="text-charcoal/60 text-sm mb-8">
                    Fill out the form below and a member of our team will get back to you within 24 hours.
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

      <Footer variant="management" />
    </>
  );
}
