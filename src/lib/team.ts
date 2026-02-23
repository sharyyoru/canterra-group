import { supabase } from './supabaseClient';

export interface TeamMember {
  id: string;
  name: string;
  name_ar?: string | null;
  title: string;
  title_ar?: string | null;
  email: string;
  phone?: string | null;
  bio?: string | null;
  bio_ar?: string | null;
  image_url?: string | null;
  department?: string | null;
  department_ar?: string | null;
  specialties?: string[] | null;
  specialties_ar?: string[] | null;
  years_experience?: number | null;
  linkedin_url?: string | null;
  featured: boolean;
  status: 'active' | 'inactive' | 'archived';
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

/**
 * Fetch all active team members
 */
export async function getTeamMembers(): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .eq('status', 'active')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching team members:', error);
    return [];
  }

  return data || [];
}

/**
 * Fetch featured team members
 */
export async function getFeaturedTeamMembers(): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .eq('status', 'active')
    .eq('featured', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching featured team members:', error);
    return [];
  }

  return data || [];
}

/**
 * Fetch team members by department
 */
export async function getTeamMembersByDepartment(department: string): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .eq('status', 'active')
    .eq('department', department)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching team members by department:', error);
    return [];
  }

  return data || [];
}

/**
 * Fetch a single team member by ID
 */
export async function getTeamMemberById(id: string): Promise<TeamMember | null> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .eq('id', id)
    .eq('status', 'active')
    .single();

  if (error) {
    console.error('Error fetching team member:', error);
    return null;
  }

  return data || null;
}

/**
 * Get available departments
 */
export async function getDepartments(): Promise<string[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('department')
    .eq('status', 'active')
    .neq('department', null);

  if (error) {
    console.error('Error fetching departments:', error);
    return [];
  }

  const departments = Array.from(new Set(data?.map((m: any) => m.department) || [])) as string[];
  return departments.sort();
}

/**
 * Create a new team member (admin only)
 */
export async function createTeamMember(member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): Promise<TeamMember | null> {
  try {
    console.log('Attempting to create team member in database with:', member);
    
    const { data, error } = await supabase
      .from('team_members')
      .insert([member])
      .select();

    if (error) {
      console.error('Supabase error when creating team member:', {
        message: error.message,
        details: (error as any).details,
        hint: (error as any).hint,
        code: (error as any).code,
        status: (error as any).status,
      });
      return null;
    }

    console.log('Team member created successfully:', data?.[0]?.id);
    return data?.[0] || null;
  } catch (err) {
    console.error('Exception when creating team member:', err);
    throw err;
  }
}

/**
 * Update a team member (admin only)
 */
/**
 * Update a team member (admin only)
 */
export async function updateTeamMember(id: string, updates: Partial<TeamMember>): Promise<TeamMember | null> {
  try {
    console.log('[updateTeamMember] Starting update for ID:', id);
    console.log('[updateTeamMember] Full updates object:', JSON.stringify(updates, null, 2));

    // First, fetch the current record to see what we're working with
    const { data: beforeUpdate, error: fetchBeforeError } = await supabase
      .from('team_members')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchBeforeError) {
      console.error('[updateTeamMember] Error fetching before update:', fetchBeforeError);
      return null;
    }

    if (!beforeUpdate) {
      console.error('[updateTeamMember] Record not found before update for ID:', id);
      return null;
    }

    console.log('[updateTeamMember] Current record before update:', JSON.stringify(beforeUpdate, null, 2));

    // Update the record
    const { error: updateError, count } = await supabase
      .from('team_members')
      .update(updates)
      .eq('id', id);

    if (updateError) {
      console.error('[updateTeamMember] Update error:', {
        message: updateError.message,
        code: (updateError as any).code,
        details: (updateError as any).details,
      });
      return null;
    }

    console.log('[updateTeamMember] Update succeeded, rows affected:', count);

    // Fetch the updated record
    const { data: afterUpdate, error: fetchAfterError } = await supabase
      .from('team_members')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchAfterError) {
      console.error('[updateTeamMember] Error fetching after update:', fetchAfterError);
      return null;
    }

    if (!afterUpdate) {
      console.error('[updateTeamMember] Record disappeared after update for ID:', id);
      return null;
    }

    console.log('[updateTeamMember] Record after update:', JSON.stringify(afterUpdate, null, 2));
    console.log('[updateTeamMember] Changes applied:', {
      before: beforeUpdate,
      after: afterUpdate,
      updates: updates,
    });

    return afterUpdate;
  } catch (err) {
    console.error('[updateTeamMember] Exception:', err);
    return null;
  }
}

/**
 * Delete a team member (admin only)
 */
export async function deleteTeamMember(id: string): Promise<boolean> {
  const { error } = await supabase.from('team_members').delete().eq('id', id);

  if (error) {
    console.error('Error deleting team member:', error);
    return false;
  }

  return true;
}

/**
 * Archive a team member instead of deleting (soft delete)
 */
export async function archiveTeamMember(id: string): Promise<boolean> {
  return updateTeamMember(id, { status: 'archived' }) !== null;
}
