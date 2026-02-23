-- CMS Management Page Content Table
CREATE TABLE IF NOT EXISTS cms_management_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Hero Section
  hero_label TEXT NOT NULL DEFAULT 'Management Division',
  hero_label_ar TEXT,
  hero_title TEXT NOT NULL DEFAULT 'Comprehensive Property Management Solutions',
  hero_title_ar TEXT,
  hero_subtitle TEXT NOT NULL DEFAULT 'We provide professional property management services tailored to your commercial and residential properties.',
  hero_subtitle_ar TEXT,
  hero_cta_primary TEXT NOT NULL DEFAULT 'Learn More',
  hero_cta_primary_ar TEXT,
  hero_cta_secondary TEXT NOT NULL DEFAULT 'Contact Us',
  hero_cta_secondary_ar TEXT,
  
  -- Services Section
  services_label TEXT NOT NULL DEFAULT 'Our Services',
  services_label_ar TEXT,
  services_title TEXT NOT NULL DEFAULT 'Professional Property Management',
  services_title_ar TEXT,
  services_description TEXT NOT NULL DEFAULT 'From maintenance coordination to tenant relations and financial management, we handle all aspects of your property.',
  services_description_ar TEXT,
  services_cta_text TEXT NOT NULL DEFAULT 'View All Services',
  services_cta_text_ar TEXT,
  
  -- Stats Section
  stat1_value TEXT NOT NULL DEFAULT '500+',
  stat1_value_ar TEXT,
  stat1_label TEXT NOT NULL DEFAULT 'Properties Managed',
  stat1_label_ar TEXT,
  stat2_value TEXT NOT NULL DEFAULT '95%',
  stat2_value_ar TEXT,
  stat2_label TEXT NOT NULL DEFAULT 'Tenant Retention',
  stat2_label_ar TEXT,
  stat3_value TEXT NOT NULL DEFAULT '24/7',
  stat3_value_ar TEXT,
  stat3_label TEXT NOT NULL DEFAULT 'Support Available',
  stat3_label_ar TEXT,
  stat4_value TEXT NOT NULL DEFAULT '15+',
  stat4_value_ar TEXT,
  stat4_label TEXT NOT NULL DEFAULT 'Years Experience',
  stat4_label_ar TEXT,
  
  -- Portfolio Section
  portfolio_label TEXT NOT NULL DEFAULT 'Featured Projects',
  portfolio_label_ar TEXT,
  portfolio_title TEXT NOT NULL DEFAULT 'Our Portfolio',
  portfolio_title_ar TEXT,
  portfolio_link_text TEXT NOT NULL DEFAULT 'View Projects',
  portfolio_link_text_ar TEXT,
  
  -- CTA Section
  cta_title TEXT NOT NULL DEFAULT 'Ready to Get Started?',
  cta_title_ar TEXT,
  cta_description TEXT NOT NULL DEFAULT 'Contact our team today to discuss your property management needs.',
  cta_description_ar TEXT,
  cta_button_text TEXT NOT NULL DEFAULT 'Get in Touch',
  cta_button_text_ar TEXT,
  
  -- Metadata
  status TEXT DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE cms_management_page ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "public_read_published" ON cms_management_page;
DROP POLICY IF EXISTS "admin_read_all" ON cms_management_page;
DROP POLICY IF EXISTS "admin_update" ON cms_management_page;
DROP POLICY IF EXISTS "admin_insert" ON cms_management_page;

-- Public can read published content
CREATE POLICY "public_read_published" ON cms_management_page
  FOR SELECT USING (status = 'published');

-- Authenticated admin users can view all
CREATE POLICY "admin_read_all" ON cms_management_page
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      INNER JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        AND EXISTS (
          SELECT 1 FROM users u
          WHERE u.id = auth.uid() AND u.is_active = true
        )
    )
  );

-- Admin can update
CREATE POLICY "admin_update" ON cms_management_page
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      INNER JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        AND EXISTS (
          SELECT 1 FROM users u
          WHERE u.id = auth.uid() AND u.is_active = true
        )
    )
  );

-- Admin can insert
CREATE POLICY "admin_insert" ON cms_management_page
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles ur
      INNER JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() AND r.name = 'admin'
        AND EXISTS (
          SELECT 1 FROM users u
          WHERE u.id = auth.uid() AND u.is_active = true
        )
    )
  );

-- Auto-update the updated_at timestamp
DROP TRIGGER IF EXISTS update_cms_management_page_updated_at ON cms_management_page;
CREATE TRIGGER update_cms_management_page_updated_at
  BEFORE UPDATE ON cms_management_page
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default data if table is empty
INSERT INTO cms_management_page (
  hero_label, hero_title, hero_subtitle, hero_cta_primary, hero_cta_secondary,
  services_label, services_title, services_description, services_cta_text,
  stat1_value, stat1_label, stat2_value, stat2_label, stat3_value, stat3_label, stat4_value, stat4_label,
  portfolio_label, portfolio_title, portfolio_link_text,
  cta_title, cta_description, cta_button_text,
  status
)
SELECT 
  'Management Division',
  'Comprehensive Property Management Solutions',
  'We provide professional property management services tailored to your commercial and residential properties.',
  'Learn More',
  'Contact Us',
  'Our Services',
  'Professional Property Management',
  'From maintenance coordination to tenant relations and financial management, we handle all aspects of your property.',
  'View All Services',
  '500+', 'Properties Managed',
  '95%', 'Tenant Retention',
  '24/7', 'Support Available',
  '15+', 'Years Experience',
  'Featured Projects',
  'Our Portfolio',
  'View Projects',
  'Ready to Get Started?',
  'Contact our team today to discuss your property management needs.',
  'Get in Touch',
  'published'
WHERE NOT EXISTS (SELECT 1 FROM cms_management_page);
