import { Suspense } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { PropertySearch } from '@/components/properties/PropertySearch';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { getFeaturedProperties, getPublicProperties } from '@/lib/properties';

export const metadata = {
  title: 'Canterra Properties | Exceptional Real Estate',
  description: 'Discover exceptional residential and commercial properties curated with the highest standards of quality by Canterra Properties.',
};

async function FeaturedPropertiesList() {
  const featuredProperties = await getFeaturedProperties();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredProperties.length > 0 ? (
        featuredProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <p className="text-charcoal/60">No featured properties available at the moment.</p>
        </div>
      )}
    </div>
  );
}

async function RecentPropertiesList() {
  const allProperties = await getPublicProperties();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {allProperties.length > 0 ? (
        allProperties.slice(0, 6).map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <p className="text-charcoal/60">No properties available at the moment.</p>
        </div>
      )}
    </div>
  );
}

export default async function PropertiesHome() {
  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-[70vh] bg-charcoal flex items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal to-charcoal-light/30" />
          
          <div className="container-custom relative z-10 w-full">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-8">
                <FourCsIcon className="w-12 h-12 text-orange" />
                <span className="text-white/60 text-sm tracking-wider uppercase">Canterra Properties</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                Discover Exceptional Properties
              </h1>
              
              <p className="text-white/60 text-lg leading-relaxed">
                Curated residential and commercial properties that reflect our commitment to quality, craftsmanship, and excellence.
              </p>
            </div>
            
            {/* Search Bar */}
            <Suspense fallback={<div className="h-48 bg-white/10 animate-pulse" />}>
              <PropertySearch />
            </Suspense>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Featured</span>
                <h2 className="text-charcoal">Exceptional Properties</h2>
              </div>
              <Link href="/properties/search" className="text-charcoal hover:text-orange transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
                View All Properties
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            
            <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-[4/3] bg-light-clay/30 animate-pulse" />
              ))}
            </div>}>
              <FeaturedPropertiesList />
            </Suspense>
          </div>
        </section>

        {/* Property Types */}
        <section className="section-padding bg-light-clay/30">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Explore</span>
              <h2 className="text-charcoal mb-6">Browse by Category</h2>
              <p className="text-charcoal/60">
                Whether you&apos;re seeking a residential sanctuary or commercial opportunity, we offer properties that meet the highest standards.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link href="/properties/residential" className="group relative overflow-hidden">
                <div className="aspect-[16/9] bg-charcoal">
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FourCsIcon className="w-32 h-32 text-white/5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-white text-2xl mb-2 group-hover:text-orange transition-colors duration-300">Residential</h3>
                  <p className="text-white/60 text-sm">Luxury homes, apartments, and townhouses</p>
                </div>
              </Link>
              
              <Link href="/properties/commercial" className="group relative overflow-hidden">
                <div className="aspect-[16/9] bg-charcoal">
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FourCsIcon className="w-32 h-32 text-white/5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-white text-2xl mb-2 group-hover:text-orange transition-colors duration-300">Commercial</h3>
                  <p className="text-white/60 text-sm">Office spaces, retail, and mixed-use properties</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Recent Listings */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Latest</span>
                <h2 className="text-charcoal">Recent Listings</h2>
              </div>
              <Link href="/properties/search" className="text-charcoal hover:text-orange transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            
            <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-[4/3] bg-light-clay/30 animate-pulse" />
              ))}
            </div>}>
              <RecentPropertiesList />
            </Suspense>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-charcoal">
          <div className="container-custom text-center">
            <h2 className="text-white mb-6">Can&apos;t Find What You&apos;re Looking For?</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-10">
              Our team has access to exclusive off-market properties. Contact us to discuss your specific requirements.
            </p>
            <Link href="/properties/contact" className="btn-primary">
              Contact Our Team
            </Link>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
