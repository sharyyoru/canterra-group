import { supabase } from './supabaseClient';

export interface Service {
  id: string;
  slug: string;
  title: string;
  title_ar?: string;
  summary: string;
  summary_ar?: string;
  features: string[];
  features_ar?: string[];
  status: 'active' | 'inactive';
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface ServiceFilters {
  includeInactive?: boolean;
}

/**
 * Fetch services with optional status filtering.
 */
export async function getServices(filters: ServiceFilters = {}): Promise<Service[]> {
  let query = supabase
    .from('services')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (!filters.includeInactive) {
    query = query.eq('status', 'active');
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching services:', error);
    return [];
  }

  return data || [];
}

/**
 * Admin: Create a new service.
 */
export async function createService(service: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service | null> {
  const { data, error } = await supabase
    .from('services')
    .insert([service])
    .select()
    .single();

  if (error) {
    console.error('Error creating service:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Update a service.
 */
export async function updateService(id: string, updates: Partial<Service>): Promise<Service | null> {
  const { data, error } = await supabase
    .from('services')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating service:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Delete a service.
 */
export async function deleteService(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting service:', error);
    return false;
  }

  return true;
}
