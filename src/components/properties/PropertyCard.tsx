import Link from 'next/link';
import { Property, formatPrice } from '@/lib/properties';
import { FourCsIcon } from '../icons/FourCsIcon';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <article className="h-full">
        {/* Image */}
        <div className="aspect-[4/3] bg-light-clay mb-4 overflow-hidden relative">
          <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
            <FourCsIcon className="w-16 h-16 text-charcoal/10 group-hover:text-charcoal/20 transition-colors duration-300" />
          </div>
          
          {/* Status Badge */}
          {property.status !== 'available' && (
            <div className="absolute top-4 left-4">
              <span className={`text-white text-xs px-3 py-1 tracking-wider uppercase ${
                property.status === 'pending' ? 'bg-orange' : 'bg-charcoal'
              }`}>
                {property.status}
              </span>
            </div>
          )}
          
          {/* Featured Badge */}
          {property.featured && property.status === 'available' && (
            <div className="absolute top-4 left-4">
              <span className="bg-orange text-white text-xs px-3 py-1 tracking-wider uppercase">
                Featured
              </span>
            </div>
          )}
          
          {/* Type Badge */}
          <div className="absolute top-4 right-4">
            <span className="bg-white/90 text-charcoal text-xs px-3 py-1 tracking-wider uppercase">
              {property.type}
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div>
          <span className="text-orange text-xs tracking-wider uppercase">{property.category}</span>
          
          <h3 className="text-charcoal text-xl mt-1 mb-2 group-hover:text-orange transition-colors duration-300">
            {property.title}
          </h3>
          
          <p className="text-charcoal/50 text-sm mb-3 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {property.address}, {property.city}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-charcoal font-medium text-lg">
              {formatPrice(property.price)}
            </span>
            
            <div className="flex items-center gap-4 text-charcoal/40 text-sm">
              {property.bedrooms && (
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {property.bedrooms} bed
                </span>
              )}
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {property.sqft.toLocaleString()} sqft
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
