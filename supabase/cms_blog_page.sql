-- CMS Blog Page Table
-- Stores editable content for the blog listing page hero section

CREATE TABLE IF NOT EXISTS cms_blog_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Hero Section
  hero_badge TEXT NOT NULL DEFAULT 'Insights',
  hero_badge_ar TEXT DEFAULT 'رؤى',
  hero_title TEXT NOT NULL DEFAULT 'Industry Knowledge & Expertise',
  hero_title_ar TEXT DEFAULT 'المعرفة والخبرة في الصناعة',
  hero_description TEXT NOT NULL DEFAULT 'Stay informed with the latest insights, trends, and best practices in property management from our team of experts.',
  hero_description_ar TEXT DEFAULT 'ابق على اطلاع بأحدث الرؤى والاتجاهات وأفضل الممارسات في إدارة الممتلكات من فريق الخبراء لدينا.',
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index
CREATE INDEX IF NOT EXISTS idx_cms_blog_page_id ON cms_blog_page(id);

-- Enable RLS
ALTER TABLE cms_blog_page ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read
CREATE POLICY "Anyone can read cms_blog_page"
  ON cms_blog_page
  FOR SELECT
  USING (true);

-- Policy: Authenticated users with admin role can update
CREATE POLICY "Admins can update cms_blog_page"
  ON cms_blog_page
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

-- Insert default content (single row)
INSERT INTO cms_blog_page (
  hero_badge,
  hero_badge_ar,
  hero_title,
  hero_title_ar,
  hero_description,
  hero_description_ar
) VALUES (
  'Insights',
  'رؤى',
  'Industry Knowledge & Expertise',
  'المعرفة والخبرة في الصناعة',
  'Stay informed with the latest insights, trends, and best practices in property management from our team of experts.',
  'ابق على اطلاع بأحدث الرؤى والاتجاهات وأفضل الممارسات في إدارة الممتلكات من فريق الخبراء لدينا.'
) ON CONFLICT DO NOTHING;
