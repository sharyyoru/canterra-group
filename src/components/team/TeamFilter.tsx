'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface TeamFilterProps {
  departments: string[];
}

export function TeamFilter({ departments }: TeamFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentDepartment = searchParams.get('department') || 'All';

  const handleDepartmentChange = (department: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (department === 'All') {
      params.delete('department');
    } else {
      params.set('department', department);
    }
    
    router.push(`/properties/team?${params.toString()}`);
  };

  const allDepartments = ['All', ...departments];

  return (
    <div className="flex flex-wrap gap-4">
      {allDepartments.map((department) => (
        <button
          key={department}
          onClick={() => handleDepartmentChange(department)}
          className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
            currentDepartment === department
              ? 'bg-charcoal text-white'
              : 'border border-light-clay text-charcoal/60 hover:border-charcoal hover:text-charcoal'
          }`}
        >
          {department}
        </button>
      ))}
    </div>
  );
}
