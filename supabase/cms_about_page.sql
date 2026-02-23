-- CMS About Page Content Table
CREATE TABLE IF NOT EXISTS cms_about_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Hero Section
  hero_title TEXT NOT NULL DEFAULT 'Tailored Experiences, Personal Service',
  hero_title_ar TEXT,
  hero_subtitle TEXT NOT NULL DEFAULT 'At Canterra Management, we believe that exceptional property management is built on relationships, attention to detail, and an unwavering commitment to excellence.',
  hero_subtitle_ar TEXT,
  
  -- Our Story Section
  story_title TEXT NOT NULL DEFAULT 'Our Story',
  story_title_ar TEXT,
  story_heading TEXT NOT NULL DEFAULT 'Built on a Foundation of Trust',
  story_heading_ar TEXT,
  story_paragraph_1 TEXT NOT NULL DEFAULT 'Canterra Management was founded with a clear vision: to redefine property management through personalized service and meticulous attention to every detail. We understood that properties are more than investments—they''re homes, businesses, and dreams.',
  story_paragraph_1_ar TEXT,
  story_paragraph_2 TEXT NOT NULL DEFAULT 'Over the years, we''ve grown from managing a handful of residential properties to overseeing an extensive portfolio of residential, commercial, and mixed-use developments. Our growth has been organic, built on referrals and the trust we''ve earned from our clients.',
  story_paragraph_2_ar TEXT,
  story_paragraph_3 TEXT NOT NULL DEFAULT 'Today, we continue to uphold the same principles that guided us from the beginning: quality, care, and an unwavering commitment to our clients'' success.',
  story_paragraph_3_ar TEXT,
  story_image_alt TEXT NOT NULL DEFAULT 'Canterra Management Office',
  story_image_alt_ar TEXT,
  
  -- Mission & Values Section
  mission_title TEXT NOT NULL DEFAULT 'Our Mission & Values',
  mission_title_ar TEXT,
  mission_subtitle TEXT NOT NULL DEFAULT 'We''re driven by a commitment to excellence in everything we do.',
  mission_subtitle_ar TEXT,
  mission_description TEXT NOT NULL DEFAULT 'Our mission guides our day-to-day operations and helps us make decisions that benefit our clients, our team, and the communities we serve.',
  mission_description_ar TEXT,
  
  -- Values (JSON array)
  values_data JSONB NOT NULL DEFAULT '[
    {"title": "Quality", "title_ar": "الجودة", "description": "We maintain the highest standards in every property we manage"},
    {"title": "Care", "title_ar": "الرعاية", "description": "We genuinely care about our clients'' success and satisfaction"},
    {"title": "Accountability", "title_ar": "المساءلة", "description": "We take responsibility for our actions and results"},
    {"title": "Innovation", "title_ar": "الابتكار", "description": "We embrace modern solutions to improve property management"}
  ]'::jsonb,
  
  -- Expertise Section
  expertise_title TEXT NOT NULL DEFAULT 'Our Expertise',
  expertise_title_ar TEXT,
  expertise_subtitle TEXT NOT NULL DEFAULT 'Decades of combined experience across all property types.',
  expertise_subtitle_ar TEXT,
  
  -- Team Section
  team_title TEXT NOT NULL DEFAULT 'Meet Our Leadership',
  team_title_ar TEXT,
  team_subtitle TEXT NOT NULL DEFAULT 'Our leadership team brings together decades of experience in property management and real estate.',
  team_subtitle_ar TEXT,
  
  -- Why Choose Us Section
  why_title TEXT NOT NULL DEFAULT 'Why Choose Canterra Management',
  why_title_ar TEXT,
  why_subtitle TEXT NOT NULL DEFAULT 'What sets us apart from other property management companies.',
  why_subtitle_ar TEXT,
  
  -- CMS Status
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies for cms_about_page
ALTER TABLE cms_about_page ENABLE ROW LEVEL SECURITY;

-- Public can view published content
CREATE POLICY "public_read_published_about" ON cms_about_page
  FOR SELECT USING (status = 'published');

-- Authenticated admin users can view all
CREATE POLICY "admin_read_all_about" ON cms_about_page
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
CREATE POLICY "admin_update_about" ON cms_about_page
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
CREATE POLICY "admin_insert_about" ON cms_about_page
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
