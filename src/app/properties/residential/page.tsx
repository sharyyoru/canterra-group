import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { getCategoriesByType, filterPropertiesByTypeAndCategory } from '@/lib/properties';
import { CategoryFilter } from '@/components/properties/CategoryFilter';

export const metadata = {
  title: 'Residential Properties | Canterra Properties',
  description: 'Discover exceptional residential properties including luxury apartments, townhouses, and penthouses from Canterra Properties.',
};

interface ResidentialPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

export default async function ResidentialPage({ searchParams }: ResidentialPageProps) {
  const params = await searchParams;
  const category = params.category;
  
  const [residentialProperties, categories] = await Promise.all([
    filterPropertiesByTypeAndCategory('residential', category),
    getCategoriesByType('residential'),
  ]);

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
            <CategoryFilter categories={categories} type="residential" />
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
