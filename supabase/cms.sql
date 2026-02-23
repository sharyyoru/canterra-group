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

-- Enable RLS on About Page
ALTER TABLE cms_about_page ENABLE ROW LEVEL SECURITY;

-- CMS Landing Page Content Table
CREATE TABLE IF NOT EXISTS cms_landing_page (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Hero Section
  hero_title TEXT NOT NULL DEFAULT 'Excellence in Real Estate',
  hero_title_ar TEXT,
  hero_subtitle TEXT NOT NULL DEFAULT 'Canterra Group embodies quality, meticulous attention to detail, and an unwavering commitment to excellence in every endeavor.',
  hero_subtitle_ar TEXT,
  
  -- About Section
  about_title TEXT NOT NULL DEFAULT 'A Legacy of Excellence',
  about_title_ar TEXT,
  about_description TEXT NOT NULL DEFAULT 'Canterra Group stands as a testament to what can be achieved when passion meets precision. Our foundation is built upon the Four Cs that define every aspect of our work.',
  about_description_ar TEXT,
  about_additional TEXT NOT NULL DEFAULT 'From carefully curated properties to meticulous management services, we deliver experiences that exceed expectations and create lasting value for our clients.',
  about_additional_ar TEXT,
  
  -- Vision Section
  vision_title TEXT NOT NULL DEFAULT 'Redefining Real Estate Excellence',
  vision_title_ar TEXT,
  vision_subtitle TEXT NOT NULL DEFAULT 'We envision a world where every property interaction reflects our unwavering standards of quality, where spaces inspire and services delight.',
  vision_subtitle_ar TEXT,
  
  -- Team Section
  team_title TEXT NOT NULL DEFAULT 'Experts Dedicated to Excellence',
  team_title_ar TEXT,
  team_subtitle TEXT NOT NULL DEFAULT 'Our team brings together decades of experience in property management, real estate, and client services.',
  team_subtitle_ar TEXT,
  
  -- Contact Section
  contact_title TEXT NOT NULL DEFAULT 'Let''s Start a Conversation',
  contact_title_ar TEXT,
  contact_description TEXT NOT NULL DEFAULT 'Whether you''re seeking your perfect property or looking for expert management services, we''re here to help you achieve your goals.',
  contact_description_ar TEXT,
  contact_email TEXT NOT NULL DEFAULT 'info@canterragroup.com',
  contact_phone TEXT NOT NULL DEFAULT '+1 (555) 123-4567',
  contact_address TEXT NOT NULL DEFAULT '123 Architecture Avenue, Suite 400',
  contact_city TEXT NOT NULL DEFAULT 'New York, NY 10001',
  
  -- CMS Status
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Four Cs Table for About Section
CREATE TABLE IF NOT EXISTS cms_four_cs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  title_ar TEXT,
  description TEXT NOT NULL,
  description_ar TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vision Cards Table
CREATE TABLE IF NOT EXISTS cms_vision_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  title_ar TEXT,
  description TEXT NOT NULL,
  description_ar TEXT,
  icon_type TEXT NOT NULL DEFAULT 'globe', -- globe, quality-check, people
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team Members Table (links to existing team_members, but CMS specific display)
CREATE TABLE IF NOT EXISTS cms_team_display (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_member_id UUID REFERENCES team_members(id) ON DELETE CASCADE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on CMS tables
ALTER TABLE cms_landing_page ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_four_cs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_vision_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE cms_team_display ENABLE ROW LEVEL SECURITY;

-- RLS Policies for CMS Landing Page
CREATE POLICY "Anyone can view published landing page content"
  ON cms_landing_page FOR SELECT
  USING (status = 'published');

CREATE POLICY "Authenticated users can view all landing page content"
  ON cms_landing_page FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update landing page content"
  ON cms_landing_page FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      INNER JOIN roles ON user_roles.role_id = roles.id
      WHERE user_roles.user_id = auth.uid()
      AND roles.name = 'admin'
    )
  );

-- RLS Policies for CMS About Page
CREATE POLICY "Anyone can view published about page content"
  ON cms_about_page FOR SELECT
  USING (status = 'published');

CREATE POLICY "Authenticated users can view all about page content"
  ON cms_about_page FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update about page content"
  ON cms_about_page FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      INNER JOIN roles ON user_roles.role_id = roles.id
      WHERE user_roles.user_id = auth.uid()
      AND roles.name = 'admin'
    )
  );

-- RLS Policies for Four Cs
CREATE POLICY "Anyone can view active four cs"
  ON cms_four_cs FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can view all four cs"
  ON cms_four_cs FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage four cs"
  ON cms_four_cs FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      INNER JOIN roles ON user_roles.role_id = roles.id
      WHERE user_roles.user_id = auth.uid()
      AND roles.name = 'admin'
    )
  );

-- RLS Policies for Vision Cards
CREATE POLICY "Anyone can view active vision cards"
  ON cms_vision_cards FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can view all vision cards"
  ON cms_vision_cards FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage vision cards"
  ON cms_vision_cards FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      INNER JOIN roles ON user_roles.role_id = roles.id
      WHERE user_roles.user_id = auth.uid()
      AND roles.name = 'admin'
    )
  );

-- RLS Policies for Team Display
CREATE POLICY "Anyone can view team display settings"
  ON cms_team_display FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage team display"
  ON cms_team_display FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      INNER JOIN roles ON user_roles.role_id = roles.id
      WHERE user_roles.user_id = auth.uid()
      AND roles.name = 'admin'
    )
  );

-- Insert default landing page content
INSERT INTO cms_landing_page (hero_title, hero_subtitle, about_title, about_description, vision_title, vision_subtitle, team_title, team_subtitle, contact_title, contact_description, status)
VALUES (
  'Excellence in Real Estate',
  'Canterra Group embodies quality, meticulous attention to detail, and an unwavering commitment to excellence in every endeavor.',
  'A Legacy of Excellence',
  'Canterra Group stands as a testament to what can be achieved when passion meets precision. Our foundation is built upon the Four Cs that define every aspect of our work.',
  'Redefining Real Estate Excellence',
  'We envision a world where every property interaction reflects our unwavering standards of quality, where spaces inspire and services delight.',
  'Experts Dedicated to Excellence',
  'Our team brings together decades of experience in property management, real estate, and client services.',
  'Let''s Start a Conversation',
  'Whether you''re seeking your perfect property or looking for expert management services, we''re here to help you achieve your goals.',
  'published'
);

-- Insert default Four Cs
INSERT INTO cms_four_cs (title, title_ar, description, description_ar, display_order, status) VALUES
  ('Craftsmanship', 'الحرفية', 'Attention to every detail', 'الاهتمام بكل تفصيل', 0, 'active'),
  ('Commitment', 'الالتزام', 'Dedicated to your success', 'مكرس لنجاحك', 1, 'active'),
  ('Care', 'الرعاية', 'Personal touch in service', 'اللمسة الشخصية في الخدمة', 2, 'active'),
  ('Confidence', 'الثقة', 'Trust in our expertise', 'الثقة في خبرتنا', 3, 'active');

-- Insert default Vision Cards
INSERT INTO cms_vision_cards (title, title_ar, description, description_ar, icon_type, display_order, status) VALUES
  ('Global Perspective', 'منظور عالمي', 'Drawing inspiration from architectural excellence worldwide to bring sophisticated design to every project.', 'الاستفادة من التميز المعماري العالمي', 'globe', 0, 'active'),
  ('Quality Assured', 'جودة مضمونة', 'Every property and service meets our rigorous standards before bearing the Canterra name.', 'كل عقار وخدمة تلبي معاييرنا الصارمة', 'quality-check', 1, 'active'),
  ('Client Focused', 'التركيز على العميل', 'Building lasting relationships through personalized service and genuine care for every client.', 'بناء علاقات دائمة من خلال الخدمة الشخصية', 'people', 2, 'active');
