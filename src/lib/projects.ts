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

export interface Project {
  id: string;
  title: string;
  title_ar?: string;
  type: 'Residential' | 'Commercial' | 'Mixed-Use';
  location: string;
  location_ar?: string;
  city: string;
  state: string;
  size: string;
  description: string;
  description_ar?: string;
  features: string[];
  amenities?: Amenity[]; // Updated: amenities as objects instead of strings
  year_completed?: number;
  units?: number;
  sqft?: number;
  status: 'active' | 'inactive' | 'archived';
  featured: boolean;
  image_url?: string;
  created_at?: string;
  updated_at?: string;
  images?: ProjectImage[];
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption?: string;
  display_order: number;
  created_at?: string;
}

export interface ProjectFilters {
  type?: string;
  city?: string;
  status?: string;
  featured?: boolean;
  search?: string;
}

/**
 * Fetch all active projects from the database
 */
export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }

  return data || [];
}

/**
 * Fetch a single project by ID
 */
export async function getProjectById(id: string): Promise<Project | null> {
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images (id, image_url, caption, display_order)')
    .eq('id', id)
    .eq('status', 'active')
    .single();

  if (error) {
    console.error('Error fetching project:', error);
    return null;
  }

  if (!data) {
    return null;
  }

  const images = (data.project_images || []) as ProjectImage[];

  return {
    ...data,
    images,
  } as Project;
}

/**
 * Fetch featured projects
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'active')
    .eq('featured', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching featured projects:', error);
    return [];
  }

  return data || [];
}

/**
 * Filter projects based on criteria
 */
export async function filterProjects(filters: ProjectFilters): Promise<Project[]> {
  let query = supabase
    .from('projects')
    .select('*')
    .eq('status', filters.status || 'active');

  if (filters.type && filters.type !== 'all') {
    query = query.eq('type', filters.type);
  }

  if (filters.city && filters.city !== 'all') {
    query = query.eq('city', filters.city);
  }

  if (filters.featured !== undefined) {
    query = query.eq('featured', filters.featured);
  }

  if (filters.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,location.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    console.error('Error filtering projects:', error);
    return [];
  }

  return data || [];
}

/**
 * Get unique cities from projects
 */
export async function getProjectCities(): Promise<string[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('city')
    .eq('status', 'active');

  if (error) {
    console.error('Error fetching project cities:', error);
    return [];
  }

  const cities = Array.from(new Set(data?.map((p) => p.city) || []));
  return cities.sort();
}

/**
 * Fetch images for a project
 */
export async function getProjectImages(projectId: string): Promise<ProjectImage[]> {
  const { data, error } = await supabase
    .from('project_images')
    .select('*')
    .eq('project_id', projectId)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching project images:', error);
    return [];
  }

  return data || [];
}

/**
 * Admin: Create a new project
 */
export async function createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()
    .single();

  if (error) {
    console.error('Error creating project:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Update a project
 */
export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating project:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Delete a project (soft delete by setting status to archived)
 */
export async function deleteProject(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('projects')
    .update({ status: 'archived' })
    .eq('id', id);

  if (error) {
    console.error('Error deleting project:', error);
    return false;
  }

  return true;
}

/**
 * Admin: Add image to project
 */
export async function addProjectImage(
  projectId: string,
  imageUrl: string,
  caption?: string,
  displayOrder?: number
): Promise<ProjectImage | null> {
  const { data, error } = await supabase
    .from('project_images')
    .insert([
      {
        project_id: projectId,
        image_url: imageUrl,
        caption,
        display_order: displayOrder || 0,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error adding project image:', error);
    return null;
  }

  return data;
}

/**
 * Admin: Delete project image
 */
export async function deleteProjectImage(imageId: string): Promise<boolean> {
  const { error } = await supabase
    .from('project_images')
    .delete()
    .eq('id', imageId);

  if (error) {
    console.error('Error deleting project image:', error);
    return false;
  }

  return true;
}

/**
 * Admin: Replace all project images for a project.
 */
export async function setProjectImages(projectId: string, imageUrls: string[]): Promise<boolean> {
  const { error: deleteError } = await supabase
    .from('project_images')
    .delete()
    .eq('project_id', projectId);

  if (deleteError) {
    console.error('Error clearing project images:', deleteError);
    return false;
  }

  if (imageUrls.length === 0) {
    return true;
  }

  const payload = imageUrls.map((imageUrl, index) => ({
    project_id: projectId,
    image_url: imageUrl,
    display_order: index,
  }));

  const { error: insertError } = await supabase
    .from('project_images')
    .insert(payload);

  if (insertError) {
    console.error('Error saving project images:', insertError);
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
 * Set amenities for a project.
 */
export async function setProjectAmenities(projectId: string, amenityIds: string[]): Promise<boolean> {
  // Delete existing amenities
  const { error: deleteError } = await supabase
    .from('project_amenities')
    .delete()
    .eq('project_id', projectId);

  if (deleteError) {
    console.error('Error clearing project amenities:', deleteError);
    return false;
  }

  if (amenityIds.length === 0) {
    return true;
  }

  // Add new amenities
  const payload = amenityIds.map((amenityId) => ({
    project_id: projectId,
    amenity_id: amenityId,
  }));

  const { error: insertError } = await supabase
    .from('project_amenities')
    .insert(payload);

  if (insertError) {
    console.error('Error saving project amenities:', insertError);
    return false;
  }

  return true;
}
/**
 * Get unique project types
 */
export async function getProjectTypes(): Promise<string[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('type')
    .eq('status', 'active')
    .neq('type', null);

  if (error) {
    console.error('Error fetching project types:', error);
    return [];
  }

  const types = Array.from(new Set(data?.map((p) => p.type) || [])) as string[];
  return types.sort();
}