-- Create CMS Services Page table
CREATE TABLE IF NOT EXISTS cms_services_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Hero Section
  hero_label TEXT NOT NULL DEFAULT 'Our Services',
  hero_label_ar TEXT,
  hero_title TEXT NOT NULL DEFAULT 'Comprehensive Management Solutions',
  hero_title_ar TEXT,
  hero_subtitle TEXT NOT NULL DEFAULT 'From daily operations to long-term strategic planning, we provide a full spectrum of property management services tailored to your unique needs.',
  hero_subtitle_ar TEXT,
  
  -- CTA Section
  cta_title TEXT NOT NULL DEFAULT 'Ready to Get Started?',
  cta_title_ar TEXT,
  cta_description TEXT NOT NULL DEFAULT 'Contact us today to discuss how our services can be tailored to meet your specific property management needs.',
  cta_description_ar TEXT,
  cta_button_text TEXT NOT NULL DEFAULT 'Request a Consultation',
  cta_button_text_ar TEXT,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on status
CREATE INDEX IF NOT EXISTS idx_cms_services_page_status ON cms_services_page(status);

-- Enable Row Level Security
ALTER TABLE cms_services_page ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access for published content
CREATE POLICY "Allow public read published services page"
  ON cms_services_page
  FOR SELECT
  USING (status = 'published');

-- Policy: Allow authenticated admin full access
CREATE POLICY "Allow admin full access to services page"
  ON cms_services_page
  FOR ALL
  USING (
    auth.uid() IN (
      SELECT user_id FROM user_roles 
      WHERE role_id IN (SELECT id FROM roles WHERE name = 'admin')
    )
  );

-- Insert default data
INSERT INTO cms_services_page (
  hero_label,
  hero_title,
  hero_subtitle,
  cta_title,
  cta_description,
  cta_button_text,
  status
) VALUES (
  'Our Services',
  'Comprehensive Management Solutions',
  'From daily operations to long-term strategic planning, we provide a full spectrum of property management services tailored to your unique needs.',
  'Ready to Get Started?',
  'Contact us today to discuss how our services can be tailored to meet your specific property management needs.',
  'Request a Consultation',
  'published'
) ON CONFLICT DO NOTHING;
