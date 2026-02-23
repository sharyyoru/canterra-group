import { supabase } from './supabaseClient';
import type { Amenity } from './propertiesAdmin';

/**
 * Fetch amenities for a specific property.
 */
export async function getPropertyAmenities(propertyId: string): Promise<Amenity[]> {
  const { data, error } = await supabase
    .from('property_amenities')
    .select('amenities (id, name, icon, category, description)')
    .eq('property_id', propertyId);

  if (error) {
    console.error('Error fetching property amenities:', error);
    return [];
  }

  return (data || []).map((item: any) => item.amenities).filter(Boolean);
}

/**
 * Fetch all amenities.
 */
export async function getAllAmenitiesList(): Promise<Amenity[]> {
  const { data, error } = await supabase
    .from('amenities')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching amenities:', error);
    return [];
  }

  return data || [];
}

/**
 * Group amenities by category.
 */
export function groupAmenitiesByCategory(amenities: Amenity[]): Record<string, Amenity[]> {
  const grouped: Record<string, Amenity[]> = {};

  amenities.forEach((amenity) => {
    const category = amenity.category || 'Other';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(amenity);
  });

  return grouped;
}
