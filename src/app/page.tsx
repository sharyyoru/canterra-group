import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { LeadForm } from '@/components/shared/LeadForm';
import { FourCsIcon } from '@/components/icons/FourCsIcon';

export default function Home() {
  return (
    <>
      <Navigation variant="group" />
      
      <main>
        {/* Hero Section - Gateway */}
        <section className="min-h-screen bg-charcoal flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light/20 to-charcoal opacity-90" />
          
          <div className="container-custom relative z-10 text-center py-32">
            <div className="flex justify-center mb-12">
              <FourCsIcon className="w-24 h-24 md:w-32 md:h-32 text-white/90" />
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 max-w-4xl mx-auto">
              Excellence in Real Estate
            </h1>
            
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed">
              Canterra Group embodies quality, meticulous attention to detail, and an unwavering commitment to excellence in every endeavor.
            </p>
            
            {/* Gateway Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Link 
                href="/properties"
                className="group bg-white/5 backdrop-blur-sm border border-white/10 p-10 md:p-12 hover:bg-white/10 transition-all duration-500 hover:border-orange/50"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 border border-white/20 flex items-center justify-center mx-auto group-hover:border-orange transition-colors duration-300">
                    <svg className="w-8 h-8 text-white/80 group-hover:text-orange transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-2xl text-white mb-4 group-hover:text-orange transition-colors duration-300">
                  Canterra Properties
                </h2>
                <p className="text-white/50 text-sm leading-relaxed">
                  Discover exceptional residential and commercial properties curated with the highest standards of quality.
                </p>
                <div className="mt-8 flex items-center justify-center gap-2 text-orange text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore Properties
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
              
              <Link 
                href="/management"
                className="group bg-white/5 backdrop-blur-sm border border-white/10 p-10 md:p-12 hover:bg-white/10 transition-all duration-500 hover:border-orange/50"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 border border-white/20 flex items-center justify-center mx-auto group-hover:border-orange transition-colors duration-300">
                    <svg className="w-8 h-8 text-white/80 group-hover:text-orange transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-2xl text-white mb-4 group-hover:text-orange transition-colors duration-300">
                  Canterra Management
                </h2>
                <p className="text-white/50 text-sm leading-relaxed">
                  Professional property management delivering tailored experiences and personalized service excellence.
                </p>
                <div className="mt-8 flex items-center justify-center gap-2 text-orange text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Our Services
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">About Us</span>
                <h2 className="text-charcoal mb-6">A Legacy of Excellence</h2>
                <p className="text-charcoal/60 mb-6">
                  Canterra Group stands as a testament to what can be achieved when passion meets precision. Our foundation is built upon the Four Cs that define every aspect of our work.
                </p>
                <p className="text-charcoal/60 mb-8">
                  From carefully curated properties to meticulous management services, we deliver experiences that exceed expectations and create lasting value for our clients.
                </p>
                
                {/* The Four Cs */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { title: 'Craftsmanship', desc: 'Attention to every detail' },
                    { title: 'Commitment', desc: 'Dedicated to your success' },
                    { title: 'Care', desc: 'Personal touch in service' },
                    { title: 'Confidence', desc: 'Trust in our expertise' },
                  ].map((item) => (
                    <div key={item.title} className="border-l-2 border-orange pl-4">
                      <h4 className="text-charcoal text-lg mb-1">{item.title}</h4>
                      <p className="text-charcoal/50 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-[4/5] bg-light-clay relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-charcoal/5 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FourCsIcon className="w-48 h-48 text-charcoal/10" />
                  </div>
                </div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-orange/10" />
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="section-padding bg-light-clay/30">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Vision</span>
              <h2 className="text-charcoal mb-6">Redefining Real Estate Excellence</h2>
              <p className="text-charcoal/60">
                We envision a world where every property interaction reflects our unwavering standards of quality, where spaces inspire and services delight.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: 'Global Perspective',
                  desc: 'Drawing inspiration from architectural excellence worldwide to bring sophisticated design to every project.',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  ),
                  title: 'Quality Assured',
                  desc: 'Every property and service meets our rigorous standards before bearing the Canterra name.',
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  ),
                  title: 'Client Focused',
                  desc: 'Building lasting relationships through personalized service and genuine care for every client.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white p-8 md:p-10 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-orange mb-6">{item.icon}</div>
                  <h3 className="text-charcoal text-xl mb-4">{item.title}</h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Get in Touch</span>
                <h2 className="text-charcoal mb-6">Let&apos;s Start a Conversation</h2>
                <p className="text-charcoal/60 mb-8">
                  Whether you&apos;re seeking your perfect property or looking for expert management services, we&apos;re here to help you achieve your goals.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light-clay/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-charcoal mb-1">Email</h4>
                      <p className="text-charcoal/60 text-sm">info@canterragroup.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light-clay/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-charcoal mb-1">Phone</h4>
                      <p className="text-charcoal/60 text-sm">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light-clay/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-charcoal mb-1">Office</h4>
                      <p className="text-charcoal/60 text-sm">123 Architecture Avenue, Suite 400<br />New York, NY 10001</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-light-clay/20 p-8 md:p-12">
                <h3 className="text-charcoal text-xl mb-8">Send Us a Message</h3>
                <LeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="group" />
    </>
  );
}
