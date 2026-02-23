import { Suspense } from 'react';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { PropertySearch } from '@/components/properties/PropertySearch';
import { filterPropertiesPublic, getPublicProperties } from '@/lib/properties';
import { SortSelector } from '@/components/properties/SortSelector';

export const metadata = {
  title: 'Search Properties | Canterra Properties',
  description: 'Search and filter exceptional residential and commercial properties from Canterra Properties.',
};

interface SearchPageProps {
  searchParams: Promise<{
    search?: string;
    type?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    bedrooms?: string;
    sort?: string;
  }>;
}

async function PropertyResults({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  
  const filteredProperties = await filterPropertiesPublic({
    type: params.type && params.type !== 'all' ? params.type : undefined,
    city: params.location && params.location !== 'all' ? params.location : undefined,
    minPrice: params.minPrice ? parseInt(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? parseInt(params.maxPrice) : undefined,
    bedrooms: params.bedrooms ? parseInt(params.bedrooms) : undefined,
    search: params.search,
  });

  // Apply sorting
  let sortedProperties = [...filteredProperties];
  const sortBy = params.sort || 'newest';
  
  switch (sortBy) {
    case 'price-high':
      sortedProperties.sort((a, b) => b.price - a.price);
      break;
    case 'price-low':
      sortedProperties.sort((a, b) => a.price - b.price);
      break;
    case 'sqft':
      sortedProperties.sort((a, b) => b.sqft - a.sqft);
      break;
    case 'newest':
    default:
      // Already ordered by created_at descending from database
      break;
  }

  const hasFilters = params.search || params.type || params.location || params.minPrice || params.maxPrice || params.bedrooms;
  const allProperties = await getPublicProperties();

  return (
    <>
      {/* Results Count */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <p className="text-charcoal/60">
          {hasFilters ? (
            <>Showing <span className="text-charcoal font-medium">{filteredProperties.length}</span> properties</>
          ) : (
            <>Showing all <span className="text-charcoal font-medium">{allProperties.length}</span> properties</>
          )}
        </p>
        
        <SortSelector currentSort={params.sort} />
      </div>

      {/* Results Grid */}
      {sortedProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-light-clay/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-charcoal/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-charcoal text-xl mb-2">No Properties Found</h3>
          <p className="text-charcoal/60 mb-8">Try adjusting your search criteria or browse all properties.</p>
        </div>
      )}
    </>
  );
}

export default async function SearchPage(props: SearchPageProps) {
  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 bg-charcoal">
          <div className="container-custom">
            <h1 className="text-white text-3xl md:text-4xl mb-4">Search Properties</h1>
            <p className="text-white/60">Find your perfect property from our curated collection.</p>
          </div>
        </section>

        {/* Search Bar */}
        <section className="py-8 bg-light-clay/30">
          <div className="container-custom">
            <Suspense fallback={<div className="h-32 bg-white animate-pulse" />}>
              <PropertySearch />
            </Suspense>
          </div>
        </section>

        {/* Results */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[4/3] bg-light-clay mb-4" />
                    <div className="h-4 bg-light-clay w-1/4 mb-2" />
                    <div className="h-6 bg-light-clay w-3/4 mb-2" />
                    <div className="h-4 bg-light-clay w-1/2" />
                  </div>
                ))}
              </div>
            }>
              <PropertyResults searchParams={props.searchParams} />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
