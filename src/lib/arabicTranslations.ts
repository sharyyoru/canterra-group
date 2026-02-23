import { supabase } from '@/lib/supabaseClient';

/**
 * Update service with Arabic translations
 */
export async function updateServiceWithArabic(
  id: string,
  payload: {
    title?: string;
    title_ar?: string;
    summary?: string;
    summary_ar?: string;
    features?: string[];
    features_ar?: string[];
  }
): Promise<boolean> {
  const { error } = await supabase
    .from('services')
    .update({
      title: payload.title,
      title_ar: payload.title_ar,
      summary: payload.summary,
      summary_ar: payload.summary_ar,
      features: payload.features,
      features_ar: payload.features_ar,
    })
    .eq('id', id);

  if (error) {
    console.error('Error updating service with Arabic:', error);
    return false;
  }

  return true;
}

/**
 * Update amenity with Arabic translations
 */
export async function updateAmenityWithArabic(
  id: string,
  payload: {
    name?: string;
    name_ar?: string;
    category?: string;
    category_ar?: string;
    description?: string;
    description_ar?: string;
  }
): Promise<boolean> {
  const { error } = await supabase
    .from('amenities')
    .update({
      name: payload.name,
      name_ar: payload.name_ar,
      category: payload.category,
      category_ar: payload.category_ar,
      description: payload.description,
      description_ar: payload.description_ar,
    })
    .eq('id', id);

  if (error) {
    console.error('Error updating amenity with Arabic:', error);
    return false;
  }

  return true;
}

/**
 * Update project with Arabic translations
 */
export async function updateProjectWithArabic(
  id: string,
  payload: {
    title?: string;
    title_ar?: string;
    description?: string;
    description_ar?: string;
    location?: string;
    location_ar?: string;
  }
): Promise<boolean> {
  const { error } = await supabase
    .from('projects')
    .update({
      title: payload.title,
      title_ar: payload.title_ar,
      description: payload.description,
      description_ar: payload.description_ar,
      location: payload.location,
      location_ar: payload.location_ar,
    })
    .eq('id', id);

  if (error) {
    console.error('Error updating project with Arabic:', error);
    return false;
  }

  return true;
}

/**
 * Update property with Arabic translations
 */
export async function updatePropertyWithArabic(
  id: string,
  payload: {
    title?: string;
    title_ar?: string;
    address?: string;
    address_ar?: string;
    city?: string;
    city_ar?: string;
    category?: string;
    category_ar?: string;
    description?: string;
    description_ar?: string;
    features?: string[];
    features_ar?: string[];
  }
): Promise<boolean> {
  const { error } = await supabase
    .from('properties')
    .update({
      title: payload.title,
      title_ar: payload.title_ar,
      address: payload.address,
      address_ar: payload.address_ar,
      city: payload.city,
      city_ar: payload.city_ar,
      category: payload.category,
      category_ar: payload.category_ar,
      description: payload.description,
      description_ar: payload.description_ar,
      features: payload.features,
      features_ar: payload.features_ar,
    })
    .eq('id', id);

  if (error) {
    console.error('Error updating property with Arabic:', error);
    return false;
  }

  return true;
}

/**
 * Get all services with Arabic translations
 */
export async function getServicesWithArabic() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching services with Arabic:', error);
    return [];
  }

  return data || [];
}

/**
 * Get all amenities with Arabic translations
 */
export async function getAmenitiesWithArabic() {
  const { data, error } = await supabase
    .from('amenities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching amenities with Arabic:', error);
    return [];
  }

  return data || [];
}

/**
 * Get all projects with Arabic translations
 */
export async function getProjectsWithArabic() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching projects with Arabic:', error);
    return [];
  }

  return data || [];
}

/**
 * Get all properties with Arabic translations
 */
export async function getPropertiesWithArabic() {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching properties with Arabic:', error);
    return [];
  }

  return data || [];
}

/**
 * Search services by Arabic title
 */
export async function searchServicesArabic(query: string) {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .or(`title_ar.ilike.%${query}%,summary_ar.ilike.%${query}%`)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error searching Arabic services:', error);
    return [];
  }

  return data || [];
}

/**
 * Search amenities by Arabic name
 */
export async function searchAmenitiesArabic(query: string) {
  const { data, error } = await supabase
    .from('amenities')
    .select('*')
    .or(
      `name_ar.ilike.%${query}%,description_ar.ilike.%${query}%,category_ar.ilike.%${query}%`
    );

  if (error) {
    console.error('Error searching Arabic amenities:', error);
    return [];
  }

  return data || [];
}

/**
 * Search properties by Arabic fields
 */
export async function searchPropertiesArabic(query: string) {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .or(
      `title_ar.ilike.%${query}%,description_ar.ilike.%${query}%,address_ar.ilike.%${query}%,city_ar.ilike.%${query}%`
    );

  if (error) {
    console.error('Error searching Arabic properties:', error);
    return [];
  }

  return data || [];
}

/**
 * Get bilingual content (English + Arabic)
 */
export function getBilingualText(enText: string | null | undefined, arText: string | null | undefined): { en: string; ar: string } {
  return {
    en: enText || '',
    ar: arText || '',
  };
}

/**
 * Format bilingual array (English + Arabic)
 */
export function getBilingualArray(
  enArray: string[] | null | undefined,
  arArray: string[] | null | undefined
): { en: string[]; ar: string[] } {
  return {
    en: enArray || [],
    ar: arArray || [],
  };
}
