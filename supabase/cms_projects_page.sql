-- CMS Projects Page Table
-- Stores content for the management projects page

CREATE TABLE IF NOT EXISTS cms_projects_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Hero Section
  hero_label TEXT NOT NULL DEFAULT 'Our Portfolio',
  hero_label_ar TEXT DEFAULT 'محفظتنا',
  hero_title TEXT NOT NULL DEFAULT 'Architectural Excellence in Management',
  hero_title_ar TEXT DEFAULT 'التميز المعماري في الإدارة',
  hero_subtitle TEXT NOT NULL DEFAULT 'Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.',
  hero_subtitle_ar TEXT DEFAULT 'تمثل كل عقار في محفظتنا التزامنا بالجودة والرعاية والخدمة الاستثنائية. استكشف مجموعتنا المتنوعة من العقارات المدارة.',
  
  -- Stats Section (4 statistics)
  stat1_value TEXT NOT NULL DEFAULT '2.5M+',
  stat1_value_ar TEXT DEFAULT '2.5M+',
  stat1_label TEXT NOT NULL DEFAULT 'Square Feet Managed',
  stat1_label_ar TEXT DEFAULT 'قدم مربع مُدار',
  
  stat2_value TEXT NOT NULL DEFAULT '150+',
  stat2_value_ar TEXT DEFAULT '150+',
  stat2_label TEXT NOT NULL DEFAULT 'Properties',
  stat2_label_ar TEXT DEFAULT 'عقارات',
  
  stat3_value TEXT NOT NULL DEFAULT '5,000+',
  stat3_value_ar TEXT DEFAULT '5,000+',
  stat3_label TEXT NOT NULL DEFAULT 'Tenants Served',
  stat3_label_ar TEXT DEFAULT 'مستأجرون',
  
  stat4_value TEXT NOT NULL DEFAULT '98%',
  stat4_value_ar TEXT DEFAULT '98%',
  stat4_label TEXT NOT NULL DEFAULT 'Occupancy Rate',
  stat4_label_ar TEXT DEFAULT 'معدل الإشغال',
  
  -- Metadata
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE cms_projects_page ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view published content
CREATE POLICY "Anyone can view published projects page"
  ON cms_projects_page
  FOR SELECT
  USING (status = 'published');

-- Policy: Authenticated users with admin role can do everything
CREATE POLICY "Admins can manage projects page"
  ON cms_projects_page
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

-- Insert default data
INSERT INTO cms_projects_page (
  hero_label,
  hero_label_ar,
  hero_title,
  hero_title_ar,
  hero_subtitle,
  hero_subtitle_ar,
  stat1_value,
  stat1_value_ar,
  stat1_label,
  stat1_label_ar,
  stat2_value,
  stat2_value_ar,
  stat2_label,
  stat2_label_ar,
  stat3_value,
  stat3_value_ar,
  stat3_label,
  stat3_label_ar,
  stat4_value,
  stat4_value_ar,
  stat4_label,
  stat4_label_ar,
  status
) VALUES (
  'Our Portfolio',
  'محفظتنا',
  'Architectural Excellence in Management',
  'التميز المعماري في الإدارة',
  'Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.',
  'تمثل كل عقار في محفظتنا التزامنا بالجودة والرعاية والخدمة الاستثنائية. استكشف مجموعتنا المتنوعة من العقارات المدارة.',
  '2.5M+',
  '2.5M+',
  'Square Feet Managed',
  'قدم مربع مُدار',
  '150+',
  '150+',
  'Properties',
  'عقارات',
  '5,000+',
  '5,000+',
  'Tenants Served',
  'مستأجرون',
  '98%',
  '98%',
  'Occupancy Rate',
  'معدل الإشغال',
  'published'
);
