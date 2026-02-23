'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface ProjectTypeFilterProps {
  types: string[];
}

export function ProjectTypeFilter({ types }: ProjectTypeFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentType = searchParams.get('type') || 'All';

  const handleTypeChange = (type: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (type === 'All') {
      params.delete('type');
    } else {
      params.set('type', type);
    }
    
    router.push(`/management/projects?${params.toString()}`);
  };

  const allTypes = ['All', ...types];

  return (
    <div className="flex flex-wrap gap-4">
      {allTypes.map((type) => (
        <button
          key={type}
          onClick={() => handleTypeChange(type)}
          className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
            currentType === type
              ? 'bg-charcoal text-white'
              : 'border border-light-clay text-charcoal/60 hover:border-charcoal hover:text-charcoal'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
