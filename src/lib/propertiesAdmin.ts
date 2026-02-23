import { supabase } from './supabaseClient';

export interface Amenity {
  id: string;
  name: string;
  name_ar?: string | null;
  icon?: string | null;
  description?: string | null;
  description_ar?: string | null;
  category?: string | null;
  category_ar?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface PropertyRecord {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  price: number;
  type: 'residential' | 'commercial';
  category: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  sqft: number;
  description: string;
  features: string[];
  amenities?: Amenity[]; // New: amenities as objects instead of strings
  featured: boolean;
  status: 'available' | 'pending' | 'sold';
  year_built?: number | null;
  created_at?: string;
  updated_at?: string;
  images: string[];
}

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  caption?: string | null;
  display_order: number;
  created_at?: string;
}

type PropertyUpsert = Omit<PropertyRecord, 'id' | 'created_at' | 'updated_at' | 'images'>;

/**
 * Fetch all properties for admin use.
 */
export async function getAdminProperties(): Promise<PropertyRecord[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*, property_images (id, image_url, caption, display_order), property_amenities (amenities (id, name, icon, category, description))')
    .order('created_at', { ascending: false })
    .order('display_order', { ascending: true, foreignTable: 'property_images' });

  if (error) {
    console.error('Error fetching properties:', error);
    return [];
  }

  return (data || []).map((property) => {
    const images = (property.property_images || []).map((image: PropertyImage) => image.image_url);
    const amenities = (property.property_amenities || []).map((pa: any) => pa.amenities);

    return {
      ...property,
      images,
      amenities: amenities.filter(Boolean),
    };
  });
}

/**
 * Admin: Create a new property.
 */
export async function createProperty(
  property: PropertyUpsert
): Promise<PropertyRecord | null> {
  const { data, error } = await supabase
    .from('properties')
    .insert([property])
    .select()
    .single();

  if (error) {
    console.error('Error creating property:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Update a property.
 */
export async function updateProperty(
  id: string,
  updates: Partial<PropertyUpsert>
): Promise<PropertyRecord | null> {
  const { data, error } = await supabase
    .from('properties')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating property:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Replace all property images for a property.
 */
export async function setPropertyImages(propertyId: string, imageUrls: string[]): Promise<boolean> {
  const { error: deleteError } = await supabase
    .from('property_images')
    .delete()
    .eq('property_id', propertyId);

  if (deleteError) {
    console.error('Error clearing property images:', deleteError);
    return false;
  }

  if (imageUrls.length === 0) {
    return true;
  }

  const payload = imageUrls.map((imageUrl, index) => ({
    property_id: propertyId,
    image_url: imageUrl,
    display_order: index,
  }));

  const { error: insertError } = await supabase
    .from('property_images')
    .insert(payload);

  if (insertError) {
    console.error('Error saving property images:', insertError);
    return false;
  }

  return true;
}

/**
 * Fetch all amenities.
 */
export async function getAllAmenities(): Promise<Amenity[]> {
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
 * Create a new amenity.
 */
export async function createAmenity(amenity: Omit<Amenity, 'id' | 'created_at' | 'updated_at'>): Promise<Amenity | null> {
  const { data, error } = await supabase
    .from('amenities')
    .insert([amenity])
    .select()
    .single();

  if (error) {
    console.error('Error creating amenity:', error);
    return null;
  }

  return data;
}

/**
 * Update an amenity.
 */
export async function updateAmenity(
  id: string,
  updates: Partial<Omit<Amenity, 'id' | 'created_at' | 'updated_at'>>
): Promise<Amenity | null> {
  const { data, error } = await supabase
    .from('amenities')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating amenity:', error);
    return null;
  }

  return data;
}

/**
 * Delete an amenity.
 */
export async function deleteAmenity(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('amenities')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting amenity:', error);
    return false;
  }

  return true;
}

/**
 * Set amenities for a property.
 */
export async function setPropertyAmenities(propertyId: string, amenityIds: string[]): Promise<boolean> {
  // Delete existing amenities
  const { error: deleteError } = await supabase
    .from('property_amenities')
    .delete()
    .eq('property_id', propertyId);

  if (deleteError) {
    console.error('Error clearing property amenities:', deleteError);
    return false;
  }

  if (amenityIds.length === 0) {
    return true;
  }

  // Add new amenities
  const payload = amenityIds.map((amenityId) => ({
    property_id: propertyId,
    amenity_id: amenityId,
  }));

  const { error: insertError } = await supabase
    .from('property_amenities')
    .insert(payload);

  if (insertError) {
    console.error('Error saving property amenities:', insertError);
    return false;
  }

  return true;
}
/**
 * Admin: Delete a property.
 */
export async function deleteProperty(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting property:', error);
    return false;
  }

  return true;
}
