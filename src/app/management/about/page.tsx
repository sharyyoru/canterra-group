import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';

export const metadata = {
  title: 'About Us | Canterra Management',
  description: 'Learn about Canterra Management\'s commitment to excellence, our team, and our approach to tailored property management services.',
};

export default function AboutPage() {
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
                Tailored Experiences, Personal Service
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                At Canterra Management, we believe that exceptional property management is built on relationships, attention to detail, and an unwavering commitment to excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Story</span>
                <h2 className="text-charcoal mb-6">Built on a Foundation of Trust</h2>
                <p className="text-charcoal/60 mb-6">
                  Canterra Management was founded with a clear vision: to redefine property management through personalized service and meticulous attention to every detail. We understood that properties are more than investments—they&apos;re homes, businesses, and dreams.
                </p>
                <p className="text-charcoal/60 mb-6">
                  Over the years, we&apos;ve grown from managing a handful of residential properties to overseeing an extensive portfolio of residential, commercial, and mixed-use developments. Our growth has been organic, built on referrals and the trust we&apos;ve earned from our clients.
                </p>
                <p className="text-charcoal/60">
                  Today, we continue to uphold the same principles that guided us from the beginning: quality, care, and an unwavering commitment to our clients&apos; success.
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
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Values</span>
              <h2 className="text-charcoal mb-6">The Principles That Guide Us</h2>
              <p className="text-charcoal/60">
                Every decision we make, every service we provide, is rooted in our core values—the Four Cs that define who we are.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Craftsmanship',
                  desc: 'We approach every task with the precision of a craftsman. From routine maintenance to complex renovations, we believe in doing things right the first time.',
                },
                {
                  title: 'Commitment',
                  desc: 'Your success is our success. We are dedicated to understanding your goals and working tirelessly to help you achieve them.',
                },
                {
                  title: 'Care',
                  desc: 'We treat every property as if it were our own. Our genuine care extends to tenants, owners, and the communities we serve.',
                },
                {
                  title: 'Confidence',
                  desc: 'With decades of experience and a track record of excellence, you can trust us to manage your property with expertise and professionalism.',
                },
              ].map((value) => (
                <div key={value.title} className="bg-white p-10 border-l-4 border-orange">
                  <h3 className="text-charcoal text-2xl mb-4">{value.title}</h3>
                  <p className="text-charcoal/60 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Team</span>
              <h2 className="text-charcoal mb-6">Experts Dedicated to Excellence</h2>
              <p className="text-charcoal/60">
                Our team brings together decades of experience in property management, real estate, and client services.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Alexandra Chen', role: 'Managing Director', bio: '20+ years in luxury property management' },
                { name: 'Michael Torres', role: 'Operations Director', bio: 'Expert in operational excellence and efficiency' },
                { name: 'Sarah Williams', role: 'Client Relations', bio: 'Dedicated to exceptional client experiences' },
              ].map((member) => (
                <div key={member.name} className="text-center">
                  <div className="w-32 h-32 bg-light-clay rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-charcoal/30 text-3xl font-light">{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="text-charcoal text-xl mb-1">{member.name}</h3>
                  <p className="text-orange text-sm mb-3">{member.role}</p>
                  <p className="text-charcoal/50 text-sm">{member.bio}</p>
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
