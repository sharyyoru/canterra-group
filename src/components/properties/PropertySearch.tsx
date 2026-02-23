'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getPublicProperties } from '@/lib/properties';

export function PropertySearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [locationOptions, setLocationOptions] = useState<string[]>([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);
  
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || 'all',
    location: searchParams.get('location') || 'all',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
  });

  // Fetch location options from database
  useEffect(() => {
    async function fetchLocations() {
      try {
        const properties = await getPublicProperties();
        const locations = Array.from(new Set(properties.map((p) => p.city))).sort() as string[];
        setLocationOptions(locations);
      } catch (error) {
        console.error('Error fetching locations:', error);
      } finally {
        setIsLoadingLocations(false);
      }
    }

    fetchLocations();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.type && filters.type !== 'all') params.set('type', filters.type);
    if (filters.location && filters.location !== 'all') params.set('location', filters.location);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.bedrooms) params.set('bedrooms', filters.bedrooms);
    
    router.push(`/properties/search?${params.toString()}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSearch} className="bg-white p-6 md:p-8 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <label htmlFor="search" className="block text-sm text-charcoal/70 mb-2">
            Address or Keyword
          </label>
          <input
            type="text"
            id="search"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Search properties..."
            className="w-full px-4 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
          />
        </div>
        
        {/* Type */}
        <div>
          <label htmlFor="type" className="block text-sm text-charcoal/70 mb-2">
            Property Type
          </label>
          <select
            id="type"
            name="type"
            value={filters.type}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
          >
            <option value="all">All Types</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-sm text-charcoal/70 mb-2">
            Location / District
          </label>
          <select
            id="location"
            name="location"
            value={filters.location}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
          >
            <option value="all">All Locations</option>
            {locationOptions.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
        
        {/* Price Range */}
        <div>
          <label htmlFor="minPrice" className="block text-sm text-charcoal/70 mb-2">
            Price Range
          </label>
          <div className="flex gap-2">
            <select
              id="minPrice"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleChange}
              className="w-full px-3 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal text-sm"
            >
              <option value="">Min</option>
              <option value="1000000">$1M</option>
              <option value="2000000">$2M</option>
              <option value="3000000">$3M</option>
              <option value="5000000">$5M</option>
              <option value="10000000">$10M</option>
            </select>
            <select
              id="maxPrice"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleChange}
              className="w-full px-3 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal text-sm"
            >
              <option value="">Max</option>
              <option value="2000000">$2M</option>
              <option value="3000000">$3M</option>
              <option value="5000000">$5M</option>
              <option value="10000000">$10M</option>
              <option value="20000000">$20M</option>
            </select>
          </div>
        </div>
        
        {/* Bedrooms */}
        <div>
          <label htmlFor="bedrooms" className="block text-sm text-charcoal/70 mb-2">
            Bedrooms
          </label>
          <select
            id="bedrooms"
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-light-clay/30 border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>
      </div>
      
      <div className="mt-6 flex justify-end">
        <button type="submit" className="btn-primary">
          Search Properties
        </button>
      </div>
    </form>
  );
}
