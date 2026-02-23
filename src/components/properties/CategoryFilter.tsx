'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface CategoryFilterProps {
  categories: string[];
  type: 'residential' | 'commercial';
}

export function CategoryFilter({ categories, type }: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || 'All';

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    
    router.push(`/properties/${type}?${params.toString()}`);
  };

  const allCategories = ['All', ...categories];

  return (
    <div className="flex flex-wrap gap-4">
      {allCategories.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryChange(category)}
          className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
            currentCategory === category
              ? 'bg-charcoal text-white'
              : 'border border-light-clay text-charcoal/60 hover:border-charcoal hover:text-charcoal'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
