import { supabase } from './supabaseClient';

export interface CMSLandingPage {
  id: string;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_subtitle: string;
  hero_subtitle_ar?: string | null;
  about_title: string;
  about_title_ar?: string | null;
  about_description: string;
  about_description_ar?: string | null;
  about_additional: string;
  about_additional_ar?: string | null;
  vision_title: string;
  vision_title_ar?: string | null;
  vision_subtitle: string;
  vision_subtitle_ar?: string | null;
  team_title: string;
  team_title_ar?: string | null;
  team_subtitle: string;
  team_subtitle_ar?: string | null;
  contact_title: string;
  contact_title_ar?: string | null;
  contact_description: string;
  contact_description_ar?: string | null;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  contact_city: string;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface CMSFourC {
  id: string;
  title: string;
  title_ar?: string | null;
  description: string;
  description_ar?: string | null;
  display_order: number;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface CMSVisionCard {
  id: string;
  title: string;
  title_ar?: string | null;
  description: string;
  description_ar?: string | null;
  icon_type: 'globe' | 'quality-check' | 'people';
  display_order: number;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface CMSAboutPage {
  id: string;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_subtitle: string;
  hero_subtitle_ar?: string | null;
  story_title: string;
  story_title_ar?: string | null;
  story_heading: string;
  story_heading_ar?: string | null;
  story_paragraph_1: string;
  story_paragraph_1_ar?: string | null;
  story_paragraph_2: string;
  story_paragraph_2_ar?: string | null;
  story_paragraph_3: string;
  story_paragraph_3_ar?: string | null;
  story_image_alt: string;
  story_image_alt_ar?: string | null;
  mission_title: string;
  mission_title_ar?: string | null;
  mission_subtitle: string;
  mission_subtitle_ar?: string | null;
  mission_description: string;
  mission_description_ar?: string | null;
  values_data: Array<{
    title: string;
    title_ar?: string;
    description: string;
  }>;
  expertise_title: string;
  expertise_title_ar?: string | null;
  expertise_subtitle: string;
  expertise_subtitle_ar?: string | null;
  team_title: string;
  team_title_ar?: string | null;
  team_subtitle: string;
  team_subtitle_ar?: string | null;
  why_title: string;
  why_title_ar?: string | null;
  why_subtitle: string;
  why_subtitle_ar?: string | null;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface CMSManagementPage {
  id: string;
  hero_label: string;
  hero_label_ar?: string | null;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_subtitle: string;
  hero_subtitle_ar?: string | null;
  hero_cta_primary: string;
  hero_cta_primary_ar?: string | null;
  hero_cta_secondary: string;
  hero_cta_secondary_ar?: string | null;
  services_label: string;
  services_label_ar?: string | null;
  services_title: string;
  services_title_ar?: string | null;
  services_description: string;
  services_description_ar?: string | null;
  services_cta_text: string;
  services_cta_text_ar?: string | null;
  stat1_value: string;
  stat1_value_ar?: string | null;
  stat1_label: string;
  stat1_label_ar?: string | null;
  stat2_value: string;
  stat2_value_ar?: string | null;
  stat2_label: string;
  stat2_label_ar?: string | null;
  stat3_value: string;
  stat3_value_ar?: string | null;
  stat3_label: string;
  stat3_label_ar?: string | null;
  stat4_value: string;
  stat4_value_ar?: string | null;
  stat4_label: string;
  stat4_label_ar?: string | null;
  portfolio_label: string;
  portfolio_label_ar?: string | null;
  portfolio_title: string;
  portfolio_title_ar?: string | null;
  portfolio_link_text: string;
  portfolio_link_text_ar?: string | null;
  cta_title: string;
  cta_title_ar?: string | null;
  cta_description: string;
  cta_description_ar?: string | null;
  cta_button_text: string;
  cta_button_text_ar?: string | null;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface CMSServicesPage {
  id: string;
  hero_label: string;
  hero_label_ar?: string | null;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_subtitle: string;
  hero_subtitle_ar?: string | null;
  cta_title: string;
  cta_title_ar?: string | null;
  cta_description: string;
  cta_description_ar?: string | null;
  cta_button_text: string;
  cta_button_text_ar?: string | null;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface CMSProjectsPage {
  id: string;
  hero_label: string;
  hero_label_ar?: string | null;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_subtitle: string;
  hero_subtitle_ar?: string | null;
  stat1_value: string;
  stat1_value_ar?: string | null;
  stat1_label: string;
  stat1_label_ar?: string | null;
  stat2_value: string;
  stat2_value_ar?: string | null;
  stat2_label: string;
  stat2_label_ar?: string | null;
  stat3_value: string;
  stat3_value_ar?: string | null;
  stat3_label: string;
  stat3_label_ar?: string | null;
  stat4_value: string;
  stat4_value_ar?: string | null;
  stat4_label: string;
  stat4_label_ar?: string | null;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  title_ar?: string | null;
  excerpt: string;
  excerpt_ar?: string | null;
  content: string;
  content_ar?: string | null;
  category: string;
  category_ar?: string | null;
  author: string;
  author_ar?: string | null;
  featured_image_url?: string | null;
  published_date: string;
  read_time: string;
  read_time_ar?: string | null;
  featured: boolean;
  display_order: number;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface CMSBlogPage {
  id: string;
  hero_badge: string;
  hero_badge_ar?: string | null;
  hero_title: string;
  hero_title_ar?: string | null;
  hero_description: string;
  hero_description_ar?: string | null;
  created_at?: string;
  updated_at?: string;
}

/**
 * Get the published landing page content (for public)
 */
export async function getLandingPagePublic(): Promise<CMSLandingPage | null> {
  const { data, error } = await supabase
    .from('cms_landing_page')
    .select('*')
    .eq('status', 'published')
    .single();

  if (error) {
    console.error('Error fetching public landing page:', error);
    return null;
  }

  return data || null;
}

/**
 * Get landing page content (admin - all versions)
 */
export async function getLandingPageAdmin(): Promise<CMSLandingPage | null> {
  const { data, error } = await supabase
    .from('cms_landing_page')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error('Error fetching landing page for admin:', error);
    return null;
  }

  return data || null;
}

/**
 * Update landing page content
 */
export async function updateLandingPage(
  updates: Partial<CMSLandingPage>
): Promise<CMSLandingPage | null> {
  try {
    // Get the current landing page
    const { data: current } = await supabase
      .from('cms_landing_page')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (!current) {
      console.error('No landing page found to update');
      return null;
    }

    const { data, error } = await supabase
      .from('cms_landing_page')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', current.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating landing page:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Exception updating landing page:', err);
    return null;
  }
}

/**
 * Get all Four Cs
 */
export async function getFourCs(includeInactive = false): Promise<CMSFourC[]> {
  let query = supabase
    .from('cms_four_cs')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeInactive) {
    query = query.eq('status', 'active');
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching Four Cs:', error);
    return [];
  }

  return data || [];
}

/**
 * Create a Four C
 */
export async function createFourC(fourC: Omit<CMSFourC, 'id' | 'created_at' | 'updated_at'>): Promise<CMSFourC | null> {
  const { data, error } = await supabase
    .from('cms_four_cs')
    .insert([fourC])
    .select()
    .single();

  if (error) {
    console.error('Error creating Four C:', error);
    return null;
  }

  return data || null;
}

/**
 * Update a Four C
 */
export async function updateFourC(id: string, updates: Partial<CMSFourC>): Promise<CMSFourC | null> {
  const { data, error } = await supabase
    .from('cms_four_cs')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating Four C:', error);
    return null;
  }

  return data || null;
}

/**
 * Delete a Four C
 */
export async function deleteFourC(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('cms_four_cs')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting Four C:', error);
    return false;
  }

  return true;
}

/**
 * Get all Vision Cards
 */
export async function getVisionCards(includeInactive = false): Promise<CMSVisionCard[]> {
  let query = supabase
    .from('cms_vision_cards')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeInactive) {
    query = query.eq('status', 'active');
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching vision cards:', error);
    return [];
  }

  return data || [];
}

/**
 * Create a Vision Card
 */
export async function createVisionCard(card: Omit<CMSVisionCard, 'id' | 'created_at' | 'updated_at'>): Promise<CMSVisionCard | null> {
  const { data, error } = await supabase
    .from('cms_vision_cards')
    .insert([card])
    .select()
    .single();

  if (error) {
    console.error('Error creating vision card:', error);
    return null;
  }

  return data || null;
}

/**
 * Update a Vision Card
 */
export async function updateVisionCard(id: string, updates: Partial<CMSVisionCard>): Promise<CMSVisionCard | null> {
  const { data, error } = await supabase
    .from('cms_vision_cards')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating vision card:', error);
    return null;
  }

  return data || null;
}

/**
 * Delete a Vision Card
 */
export async function deleteVisionCard(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('cms_vision_cards')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting vision card:', error);
    return false;
  }

  return true;
}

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
 * Get the published about page content (for public)
 */
export async function getAboutPagePublic(): Promise<CMSAboutPage | null> {
  try {
    const { data, error } = await supabase
      .from('cms_about_page')
      .select('*')
      .eq('status', 'published')
      .single();

    if (error) {
      // Handle "no rows" error gracefully
      if (error.code === 'PGRST116') {
        console.log('No published about page found');
        return null;
      }
      console.error('Error fetching public about page:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Exception in getAboutPagePublic:', err);
    return null;
  }
}

/**
 * Get about page content (admin - all versions)
 */
export async function getAboutPageAdmin(): Promise<CMSAboutPage | null> {
  try {
    const { data, error } = await supabase
      .from('cms_about_page')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      // Handle "no rows" error gracefully - just return null instead of logging error
      if (error.code === 'PGRST116') {
        console.log('No about page found - please run the initialization endpoint: POST /api/cms/about/init');
        return null;
      }
      console.error('Error fetching about page for admin:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Exception in getAboutPageAdmin:', err);
    return null;
  }
}

/**
 * Update about page content
 */
export async function updateAboutPage(
  updates: Partial<CMSAboutPage>
): Promise<CMSAboutPage | null> {
  try {
    // Get the current about page
    const { data: current, error: fetchError } = await supabase
      .from('cms_about_page')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    // If no record exists, create one
    if (!current) {
      console.log('No about page found, creating new one...');
      const { data, error } = await supabase
        .from('cms_about_page')
        .insert([
          {
            hero_title: 'Tailored Experiences, Personal Service',
            hero_subtitle: 'At Canterra Management, we believe that exceptional property management is built on relationships, attention to detail, and an unwavering commitment to excellence.',
            story_title: 'Our Story',
            story_heading: 'Built on a Foundation of Trust',
            story_paragraph_1: 'Canterra Management was founded with a clear vision: to redefine property management through personalized service and meticulous attention to every detail.',
            story_paragraph_2: 'Over the years, we\'ve grown from managing a handful of residential properties to overseeing an extensive portfolio of residential, commercial, and mixed-use developments.',
            story_paragraph_3: 'Today, we continue to uphold the same principles that guided us from the beginning: quality, care, and an unwavering commitment to our clients\' success.',
            story_image_alt: 'Canterra Management Office',
            mission_title: 'Our Mission & Values',
            mission_subtitle: 'We\'re driven by a commitment to excellence in everything we do.',
            mission_description: 'Our mission guides our day-to-day operations and helps us make decisions that benefit our clients, our team, and the communities we serve.',
            values_data: [
              { title: 'Quality', title_ar: 'الجودة', description: 'We maintain the highest standards in every property we manage' },
              { title: 'Care', title_ar: 'الرعاية', description: 'We genuinely care about our clients\' success and satisfaction' },
              { title: 'Accountability', title_ar: 'المساءلة', description: 'We take responsibility for our actions and results' },
              { title: 'Innovation', title_ar: 'الابتكار', description: 'We embrace modern solutions to improve property management' },
            ],
            expertise_title: 'Our Expertise',
            expertise_subtitle: 'Decades of combined experience across all property types.',
            team_title: 'Meet Our Leadership',
            team_subtitle: 'Our leadership team brings together decades of experience in property management and real estate.',
            why_title: 'Why Choose Canterra Management',
            why_subtitle: 'What sets us apart from other property management companies.',
            status: 'published',
            ...updates,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Error creating about page:', error);
        return null;
      }

      return data || null;
    }

    // Update existing record
    const { data, error } = await supabase
      .from('cms_about_page')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', current.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating about page:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Exception updating about page:', err);
    return null;
  }
}

/**
 * Get active team members for landing page display
 */
export async function getTeamMembersForDisplay(limit?: number): Promise<TeamMember[]> {
  let query = supabase
    .from('team_members')
    .select('*')
    .eq('status', 'active')
    .order('display_order', { ascending: true });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching team members:', error);
    return [];
  }

  return data || [];
}

/**
 * Get the published management page content (for public)
 */
export async function getManagementPagePublic(): Promise<CMSManagementPage | null> {
  const { data, error } = await supabase
    .from('cms_management_page')
    .select('*')
    .eq('status', 'published')
    .single();

  if (error) {
    console.error('Error fetching public management page:', error);
    return null;
  }

  return data || null;
}

/**
 * Get management page content (admin - all versions)
 */
export async function getManagementPageAdmin(): Promise<CMSManagementPage | null> {
  const { data, error } = await supabase
    .from('cms_management_page')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error('Error fetching management page for admin:', error);
    return null;
  }

  return data || null;
}

/**
 * Update management page content
 */
export async function updateManagementPage(
  updates: Partial<CMSManagementPage>
): Promise<CMSManagementPage | null> {
  try {
    // Get the current management page
    const { data: current } = await supabase
      .from('cms_management_page')
      .select('id')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (!current) {
      console.error('No management page found to update');
      return null;
    }

    const { data, error } = await supabase
      .from('cms_management_page')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', current.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating management page:', error);
      return null;
    }

    return data || null;
  } catch (err) {
    console.error('Exception updating management page:', err);
    return null;
  }
}

/**
 * Get published services page content (for public)
 */
export async function getServicesPagePublic(): Promise<CMSServicesPage | null> {
  const { data, error } = await supabase
    .from('cms_services_page')
    .select('*')
    .eq('status', 'published')
    .single();

  if (error) {
    console.error('Error fetching public services page:', error);
    return null;
  }

  return data || null;
}

/**
 * Get services page content (admin - all versions)
 */
export async function getServicesPageAdmin(): Promise<CMSServicesPage | null> {
  try {
    const { data, error } = await supabase
      .from('cms_services_page')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('No services page found in database');
        return null;
      }
      console.error('Error fetching services page for admin:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error in getServicesPageAdmin:', error);
    return null;
  }
}

/**
 * Update services page
 */
export async function updateServicesPage(updates: Partial<CMSServicesPage>): Promise<CMSServicesPage | null> {
  try {
    // First, try to get existing record
    const existing = await getServicesPageAdmin();

    let result;
    if (existing) {
      // Update existing record
      const { data, error } = await supabase
        .from('cms_services_page')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) {
        console.error('Error updating services page:', error);
        return null;
      }
      result = data;
    } else {
      // Create new record with default values
      const { data, error } = await supabase
        .from('cms_services_page')
        .insert([{
          hero_label: updates.hero_label || 'Our Services',
          hero_title: updates.hero_title || 'Comprehensive Management Solutions',
          hero_subtitle: updates.hero_subtitle || 'From daily operations to long-term strategic planning, we provide a full spectrum of property management services tailored to your unique needs.',
          cta_title: updates.cta_title || 'Ready to Get Started?',
          cta_description: updates.cta_description || 'Contact us today to discuss how our services can be tailored to meet your specific property management needs.',
          cta_button_text: updates.cta_button_text || 'Request a Consultation',
          status: updates.status || 'published',
          ...updates,
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating services page:', error);
        return null;
      }
      result = data;
    }

    return result;
  } catch (error) {
    console.error('Unexpected error in updateServicesPage:', error);
    return null;
  }
}

/**
 * Get published projects page content (for public)
 */
export async function getProjectsPagePublic(): Promise<CMSProjectsPage | null> {
  const { data, error } = await supabase
    .from('cms_projects_page')
    .select('*')
    .eq('status', 'published')
    .single();

  if (error) {
    console.error('Error fetching public projects page:', error);
    return null;
  }

  return data || null;
}

/**
 * Get projects page content (admin - all versions)
 */
export async function getProjectsPageAdmin(): Promise<CMSProjectsPage | null> {
  try {
    const { data, error } = await supabase
      .from('cms_projects_page')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('No projects page found in database');
        return null;
      }
      console.error('Error fetching projects page for admin:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error in getProjectsPageAdmin:', error);
    return null;
  }
}

/**
 * Update projects page
 */
export async function updateProjectsPage(updates: Partial<CMSProjectsPage>): Promise<CMSProjectsPage | null> {
  try {
    // First, try to get existing record
    const existing = await getProjectsPageAdmin();

    let result;
    if (existing) {
      // Update existing record
      const { data, error } = await supabase
        .from('cms_projects_page')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) {
        console.error('Error updating projects page:', error);
        return null;
      }
      result = data;
    } else {
      // Create new record with default values
      const { data, error } = await supabase
        .from('cms_projects_page')
        .insert([{
          hero_label: updates.hero_label || 'Our Portfolio',
          hero_title: updates.hero_title || 'Architectural Excellence in Management',
          hero_subtitle: updates.hero_subtitle || 'Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.',
          stat1_value: updates.stat1_value || '2.5M+',
          stat1_label: updates.stat1_label || 'Square Feet Managed',
          stat2_value: updates.stat2_value || '150+',
          stat2_label: updates.stat2_label || 'Properties',
          stat3_value: updates.stat3_value || '5,000+',
          stat3_label: updates.stat3_label || 'Tenants Served',
          stat4_value: updates.stat4_value || '98%',
          stat4_label: updates.stat4_label || 'Occupancy Rate',
          status: updates.status || 'published',
          ...updates,
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating projects page:', error);
        return null;
      }
      result = data;
    }

    return result;
  } catch (error) {
    console.error('Unexpected error in updateProjectsPage:', error);
    return null;
  }
}

/**
 * Get all published blog posts (for public)
 */
export async function getBlogPostsPublic(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'published')
    .order('published_date', { ascending: false });

  if (error) {
    console.error('Error fetching public blog posts:', error);
    return [];
  }

  return data || [];
}

/**
 * Get featured blog post (for public)
 */
export async function getFeaturedBlogPost(): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('published_date', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('Error fetching featured blog post:', error);
    return null;
  }

  return data;
}

/**
 * Get blog post by slug (for public)
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error) {
    console.error('Error fetching blog post by slug:', error);
    return null;
  }

  return data;
}

/**
 * Get all blog posts (admin - all statuses)
 */
export async function getBlogPostsAdmin(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('published_date', { ascending: false });

  if (error) {
    console.error('Error fetching blog posts for admin:', error);
    return [];
  }

  return data || [];
}

/**
 * Get blog post by ID (admin)
 */
export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching blog post by ID:', error);
    return null;
  }

  return data;
}

/**
 * Create new blog post
 */
export async function createBlogPost(post: Partial<BlogPost>): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .insert([{
      slug: post.slug || '',
      title: post.title || 'Untitled Post',
      excerpt: post.excerpt || '',
      content: post.content || '',
      category: post.category || 'Uncategorized',
      author: post.author || 'Canterra Management',
      published_date: post.published_date || new Date().toISOString().split('T')[0],
      read_time: post.read_time || '5 min read',
      featured: post.featured || false,
      display_order: post.display_order || 0,
      status: post.status || 'draft',
      ...post,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating blog post:', error);
    return null;
  }

  return data;
}

/**
 * Update blog post
 */
export async function updateBlogPost(id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating blog post:', error);
    return null;
  }

  return data;
}

/**
 * Delete blog post
 */
export async function deleteBlogPost(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting blog post:', error);
    return false;
  }

  return true;
}

/**
 * Get unique blog categories (for filtering)
 */
export async function getBlogCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('category')
    .eq('status', 'published');

  if (error) {
    console.error('Error fetching blog categories:', error);
    return [];
  }

  const categories = [...new Set(data?.map(post => post.category) || [])];
  return categories.sort();
}

// ==================== Blog Page CMS ====================

/**
 * Get blog page CMS content (public)
 */
export async function getBlogPageCMS(): Promise<CMSBlogPage | null> {
  const { data, error } = await supabase
    .from('cms_blog_page')
    .select('*')
    .single();

  if (error) {
    console.error('Error fetching blog page CMS:', error);
    return null;
  }

  return data;
}

/**
 * Update blog page CMS content
 */
export async function updateBlogPageCMS(updates: Partial<CMSBlogPage>): Promise<boolean> {
  const { error } = await supabase
    .from('cms_blog_page')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', (await getBlogPageCMS())?.id);

  if (error) {
    console.error('Error updating blog page CMS:', error);
    return false;
  }

  return true;
}

// ==================== PROPERTIES CONTACT PAGE CMS ====================

export interface CMSPropertiesContact {
  id: string;
  // Hero Section
  hero_badge: string | null;
  hero_badge_ar: string | null;
  hero_title: string | null;
  hero_title_ar: string | null;
  hero_description: string | null;
  hero_description_ar: string | null;
  // Contact Info Section
  section_title: string | null;
  section_title_ar: string | null;
  // Sales Office
  office_title: string | null;
  office_title_ar: string | null;
  office_address: string | null;
  office_address_ar: string | null;
  // Phone Numbers
  phone_title: string | null;
  phone_title_ar: string | null;
  phone_sales: string | null;
  phone_general: string | null;
  // Email Addresses
  email_title: string | null;
  email_title_ar: string | null;
  email_sales: string | null;
  email_info: string | null;
  // Office Hours
  hours_title: string | null;
  hours_title_ar: string | null;
  hours_weekday: string | null;
  hours_weekday_ar: string | null;
  hours_saturday: string | null;
  hours_saturday_ar: string | null;
  hours_sunday: string | null;
  hours_sunday_ar: string | null;
  // Private Viewings
  viewing_title: string | null;
  viewing_title_ar: string | null;
  viewing_description: string | null;
  viewing_description_ar: string | null;
  // Contact Form Section
  form_title: string | null;
  form_title_ar: string | null;
  form_description: string | null;
  form_description_ar: string | null;
  // Metadata
  updated_at: string;
  created_at: string;
}

export async function getPropertiesContactCMS(): Promise<CMSPropertiesContact | null> {
  const { data, error } = await supabase
    .from('cms_properties_contact')
    .select('*')
    .single();

  if (error) {
    console.error('Error fetching properties contact CMS:', error);
    return null;
  }

  return data;
}

export async function updatePropertiesContactCMS(updates: Partial<CMSPropertiesContact>): Promise<boolean> {
  const { error } = await supabase
    .from('cms_properties_contact')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', (await getPropertiesContactCMS())?.id);

  if (error) {
    console.error('Error updating properties contact CMS:', error);
    return false;
  }

  return true;
}
