import { supabase } from '@/lib/supabaseClient';

export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  interest?: string;
  message?: string;
  property_id?: string;
  property_title?: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export async function getAllLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads:', error);
    return [];
  }

  return data || [];
}

export async function getLeadById(id: string): Promise<Lead | null> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching lead:', error);
    return null;
  }

  return data;
}

export async function createLead(payload: {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  interest?: string;
  message?: string;
  property_id?: string;
  property_title?: string;
  source?: string;
  status?: Lead['status'];
  notes?: string;
}): Promise<Lead | null> {
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        first_name: payload.first_name,
        last_name: payload.last_name,
        email: payload.email,
        phone: payload.phone || null,
        interest: payload.interest || null,
        message: payload.message || null,
        property_id: payload.property_id || null,
        property_title: payload.property_title || null,
        source: payload.source || 'admin',
        status: payload.status || 'new',
        notes: payload.notes || null,
      },
    ])
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating lead:', error);
    return null;
  }

  return data;
}

export async function updateLead(
  id: string,
  payload: Partial<{
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    interest?: string;
    message?: string;
    property_id?: string;
    property_title?: string;
    status: Lead['status'];
    notes?: string;
  }>
): Promise<Lead | null> {
  const { data, error } = await supabase
    .from('leads')
    .update(payload)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error updating lead:', error);
    return null;
  }

  return data;
}

export async function deleteLead(id: string): Promise<boolean> {
  const { error } = await supabase.from('leads').delete().eq('id', id);

  if (error) {
    console.error('Error deleting lead:', error);
    return false;
  }

  return true;
}

export async function getLeadsByStatus(status: Lead['status']): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('status', status)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads by status:', error);
    return [];
  }

  return data || [];
}

export async function searchLeads(query: string): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .or(
      `first_name.ilike.%${query}%,last_name.ilike.%${query}%,email.ilike.%${query}%,phone.ilike.%${query}%`
    )
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching leads:', error);
    return [];
  }

  return data || [];
}
