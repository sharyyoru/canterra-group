import type { Amenity } from '@/lib/propertiesAdmin';

interface AmenitiesListProps {
  amenities: Amenity[];
  showCategory?: boolean;
  className?: string;
}

export default function AmenitiesList({
  amenities,
  showCategory = false,
  className = '',
}: AmenitiesListProps) {
  if (!amenities || amenities.length === 0) {
    return null;
  }

  // Group by category if needed
  const grouped = showCategory
    ? amenities.reduce(
        (acc, amenity) => {
          const category = amenity.category || 'Other';
          if (!acc[category]) acc[category] = [];
          acc[category].push(amenity);
          return acc;
        },
        {} as Record<string, Amenity[]>
      )
    : { All: amenities };

  return (
    <div className={className}>
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category}>
          {showCategory && Object.keys(grouped).length > 1 && (
            <h3 className="text-charcoal font-medium text-sm mb-3 mt-4">{category}</h3>
          )}
          <ul className="space-y-2">
            {items.map((amenity) => (
              <li key={amenity.id} className="flex items-start gap-2 text-charcoal/70 text-sm">
                {amenity.icon && (
                  <span className="text-orange text-lg mt-0.5">
                    <i className={`bi bi-${amenity.icon}`} />
                  </span>
                )}
                <span>{amenity.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
