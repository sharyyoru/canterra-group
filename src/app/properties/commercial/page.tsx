import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { getCategoriesByType, filterPropertiesByTypeAndCategory } from '@/lib/properties';
import { CategoryFilter } from '@/components/properties/CategoryFilter';

export const metadata = {
  title: 'Commercial Properties | Canterra Properties',
  description: 'Discover exceptional commercial properties including office spaces, retail locations, and mixed-use developments from Canterra Properties.',
};

interface CommercialPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

export default async function CommercialPage({ searchParams }: CommercialPageProps) {
  const params = await searchParams;
  const category = params.category;
  
  const [commercialProperties, categories] = await Promise.all([
    filterPropertiesByTypeAndCategory('commercial', category),
    getCategoriesByType('commercial'),
  ]);

  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Commercial</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Premium Business Spaces
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Office towers, retail flagships, and mixed-use developments that provide the foundation for business success.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-white border-b border-light-clay">
          <div className="container-custom">
            <CategoryFilter categories={categories} type="commercial" />
          </div>
        </section>

        {/* Properties Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="mb-8">
              <p className="text-charcoal/60">
                Showing <span className="text-charcoal font-medium">{commercialProperties.length}</span> commercial properties
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {commercialProperties.map((property) => (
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
