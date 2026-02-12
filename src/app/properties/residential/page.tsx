import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { properties } from '@/lib/properties';

export const metadata = {
  title: 'Residential Properties | Canterra Properties',
  description: 'Discover exceptional residential properties including luxury apartments, townhouses, and penthouses from Canterra Properties.',
};

export default function ResidentialPage() {
  const residentialProperties = properties.filter((p) => p.type === 'residential');

  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Residential</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Luxury Living Spaces
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                From stunning penthouses to charming townhouses, discover residential properties that define exceptional living.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-white border-b border-light-clay">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              {['All', 'Penthouse', 'Townhouse', 'Apartment', 'Loft', 'Duplex'].map((filter) => (
                <button
                  key={filter}
                  className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                    filter === 'All'
                      ? 'bg-charcoal text-white'
                      : 'border border-light-clay text-charcoal/60 hover:border-charcoal hover:text-charcoal'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="mb-8">
              <p className="text-charcoal/60">
                Showing <span className="text-charcoal font-medium">{residentialProperties.length}</span> residential properties
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {residentialProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
