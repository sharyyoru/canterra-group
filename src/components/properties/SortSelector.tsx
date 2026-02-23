'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface SortSelectorProps {
  currentSort?: string;
}

export function SortSelector({ currentSort = 'newest' }: SortSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sortValue = e.target.value;
    const params = new URLSearchParams(searchParams);
    
    if (sortValue && sortValue !== 'newest') {
      params.set('sort', sortValue);
    } else {
      params.delete('sort');
    }
    
    router.push(`/properties/search?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-4">
      <span className="text-charcoal/50 text-sm">Sort by:</span>
      <select 
        value={currentSort || 'newest'}
        onChange={handleSortChange}
        className="px-4 py-2 bg-white border border-light-clay focus:border-charcoal outline-none transition-colors duration-300 text-charcoal text-sm cursor-pointer"
      >
        <option value="newest">Newest First</option>
        <option value="price-high">Price: High to Low</option>
        <option value="price-low">Price: Low to High</option>
        <option value="sqft">Square Feet (Largest)</option>
      </select>
    </div>
  );
}
