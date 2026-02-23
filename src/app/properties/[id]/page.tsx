import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { LeadForm } from '@/components/shared/LeadForm';
import { FourCsIcon } from '@/components/icons/FourCsIcon';
import { getPropertyByIdFromDb, getPropertyById, formatPrice, getPublicProperties, properties } from '@/lib/properties';

interface PropertyPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  // Fetch from database for dynamic generation
  const dbProperties = await getPublicProperties();
  if (dbProperties.length > 0) {
    return dbProperties.slice(0, 10).map((property) => ({
      id: property.id,
    }));
  }
  
  // Fallback to static properties
  return properties.slice(0, 10).map((property) => ({
    id: property.id,
  }));
}

export async function generateMetadata({ params }: PropertyPageProps) {
  const { id } = await params;
  
  // Try database first
  let property = await getPropertyByIdFromDb(id);
  if (!property) {
    // Fallback to static
    property = getPropertyById(id) || null;
  }
  
  if (!property) {
    return {
      title: 'Property Not Found | Canterra Properties',
    };
  }

  return {
    title: `${property.title} | Canterra Properties`,
    description: property.description,
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { id } = await params;
  
  // Try database first
  let property = await getPropertyByIdFromDb(id);
  if (!property) {
    // Fallback to static
    property = getPropertyById(id) || null;
  }

  if (!property) {
    notFound();
  }

  return (
    <>
      <Navigation variant="properties" />
      
      <main className="pt-20">
        {/* Breadcrumb */}
        <section className="py-4 bg-light-clay/30 border-b border-light-clay">
          <div className="container-custom">
            <nav className="flex items-center gap-2 text-sm text-charcoal/50">
              <Link href="/properties" className="hover:text-charcoal transition-colors">Properties</Link>
              <span>/</span>
              <Link href={`/properties/${property.type}`} className="hover:text-charcoal transition-colors capitalize">{property.type}</Link>
              <span>/</span>
              <span className="text-charcoal">{property.title}</span>
            </nav>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="bg-white">
          <div className="container-custom py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 aspect-[16/10] bg-light-clay overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 flex items-center justify-center">
                  <FourCsIcon className="w-32 h-32 text-charcoal/10" />
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-light-clay overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-charcoal/15 to-charcoal/5 flex items-center justify-center">
                    <FourCsIcon className="w-16 h-16 text-charcoal/10" />
                  </div>
                </div>
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full bg-light-clay overflow-hidden relative">
                  <div className="w-full h-full bg-gradient-to-br from-charcoal/15 to-charcoal/5 flex items-center justify-center">
                    <FourCsIcon className="w-16 h-16 text-charcoal/10" />
                  </div>
                  <div className="absolute inset-0 bg-charcoal/60 flex items-center justify-center cursor-pointer hover:bg-charcoal/70 transition-colors">
                    <span className="text-white text-sm font-medium">View All Photos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Property Details */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Header */}
                <div className="mb-8 pb-8 border-b border-light-clay">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="bg-orange text-white text-xs px-3 py-1 tracking-wider uppercase">
                      {property.category}
                    </span>
                    <span className="bg-light-clay text-charcoal text-xs px-3 py-1 tracking-wider uppercase">
                      {property.type}
                    </span>
                    {property.status !== 'available' && (
                      <span className={`text-white text-xs px-3 py-1 tracking-wider uppercase ${
                        property.status === 'pending' ? 'bg-orange' : 'bg-charcoal'
                      }`}>
                        {property.status}
                      </span>
                    )}
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl text-charcoal mb-4">{property.title}</h1>
                  
                  <p className="text-charcoal/60 flex items-center gap-2 mb-6">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {property.address}, {property.city}, {property.state} {(property as any).zipCode || (property as any).zip_code}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6">
                    <span className="text-3xl text-charcoal font-medium">{formatPrice(property.price)}</span>
                    <div className="flex items-center gap-6 text-charcoal/60">
                      {property.bedrooms && (
                        <span className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                          {property.bedrooms} Beds
                        </span>
                      )}
                      {property.bathrooms && (
                        <span className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                          </svg>
                          {property.bathrooms} Baths
                        </span>
                      )}
                      <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                        {property.sqft.toLocaleString()} sqft
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8 pb-8 border-b border-light-clay">
                  <h2 className="text-charcoal text-xl mb-4">Description</h2>
                  <p className="text-charcoal/60 leading-relaxed">{property.description}</p>
                </div>

                {/* Features */}
                <div className="mb-8 pb-8 border-b border-light-clay">
                  <h2 className="text-charcoal text-xl mb-6">Features</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {property.features.map((feature, index) => (
                      <li key={`feature-${index}`} className="flex items-center gap-3 text-charcoal/70">
                        <svg className="w-5 h-5 text-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities */}
                {property.amenities && property.amenities.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-charcoal text-xl mb-6">Amenities</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {property.amenities.map((amenity: any) => (
                        <div key={amenity.id || amenity} className="bg-light-clay/30 p-4 text-center">
                          <span className="text-charcoal/70 text-sm">{amenity.name || amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Property Details */}
                <div className="bg-light-clay/30 p-6">
                  <h2 className="text-charcoal text-xl mb-6">Property Details</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <div>
                      <span className="text-charcoal/50 text-sm block mb-1">Property Type</span>
                      <span className="text-charcoal capitalize">{property.type}</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 text-sm block mb-1">Category</span>
                      <span className="text-charcoal">{property.category}</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 text-sm block mb-1">Year Built</span>
                      <span className="text-charcoal">{(property as any).yearBuilt || (property as any).year_built}</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 text-sm block mb-1">Square Feet</span>
                      <span className="text-charcoal">{property.sqft.toLocaleString()}</span>
                    </div>
                    {property.bedrooms && (
                      <div>
                        <span className="text-charcoal/50 text-sm block mb-1">Bedrooms</span>
                        <span className="text-charcoal">{property.bedrooms}</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div>
                        <span className="text-charcoal/50 text-sm block mb-1">Bathrooms</span>
                        <span className="text-charcoal">{property.bathrooms}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar - Lead Form */}
              <div className="lg:col-span-1">
                <div className="sticky top-28">
                  <div className="bg-light-clay/20 p-6 md:p-8 mb-6">
                    <h3 className="text-charcoal text-xl mb-2">Interested in this property?</h3>
                    <p className="text-charcoal/60 text-sm mb-6">Fill out the form below and our team will get back to you.</p>
                    <LeadForm variant="property" propertyId={property.id} propertyTitle={property.title} />
                  </div>
                  
                  <div className="bg-charcoal p-6 text-center">
                    <p className="text-white/60 text-sm mb-2">Need immediate assistance?</p>
                    <a href="tel:+15551234567" className="text-white text-lg font-medium hover:text-orange transition-colors">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="properties" />
    </>
  );
}
