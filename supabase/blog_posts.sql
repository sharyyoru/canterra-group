-- Blog Posts Table
-- Stores blog posts for the management blog

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Basic Info
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  title_ar TEXT,
  excerpt TEXT NOT NULL,
  excerpt_ar TEXT,
  content TEXT NOT NULL,
  content_ar TEXT,
  
  -- Categorization
  category TEXT NOT NULL,
  category_ar TEXT,
  author TEXT NOT NULL DEFAULT 'Canterra Management',
  author_ar TEXT DEFAULT 'إدارة كانتيرا',
  
  -- Media
  featured_image_url TEXT,
  
  -- Metadata
  published_date DATE NOT NULL DEFAULT CURRENT_DATE,
  read_time TEXT NOT NULL DEFAULT '5 min read',
  read_time_ar TEXT DEFAULT '5 دقائق قراءة',
  
  -- Display
  featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);

-- Create index on status and published_date for queries
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_date ON blog_posts(status, published_date DESC);

-- Create index on category for filtering
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);

-- Enable RLS
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view published posts
CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts
  FOR SELECT
  USING (status = 'published');

-- Policy: Authenticated users with admin role can do everything
CREATE POLICY "Admins can manage blog posts"
  ON blog_posts
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

-- Insert sample blog posts
INSERT INTO blog_posts (
  slug,
  title,
  title_ar,
  excerpt,
  excerpt_ar,
  content,
  content_ar,
  category,
  category_ar,
  author,
  published_date,
  read_time,
  featured,
  display_order,
  status
) VALUES 
(
  'future-of-commercial-property-management',
  'The Future of Commercial Property Management',
  'مستقبل إدارة الممتلكات التجارية',
  'Exploring emerging trends in technology, sustainability, and tenant experience that are reshaping commercial real estate.',
  'استكشاف الاتجاهات الناشئة في التكنولوجيا والاستدامة وتجربة المستأجر التي تعيد تشكيل العقارات التجارية.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Industry Trends',
  'اتجاهات الصناعة',
  'Canterra Management',
  '2026-01-15',
  '5 min read',
  true,
  1,
  'published'
),
(
  'maximizing-property-value-through-strategic-maintenance',
  'Maximizing Property Value Through Strategic Maintenance',
  'تعظيم قيمة العقار من خلال الصيانة الاستراتيجية',
  'How proactive maintenance programs can significantly increase property value and reduce long-term costs.',
  'كيف يمكن لبرامج الصيانة الاستباقية أن تزيد بشكل كبير من قيمة العقار وتقلل من التكاليف طويلة الأجل.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Best Practices',
  'أفضل الممارسات',
  'Canterra Management',
  '2026-01-08',
  '4 min read',
  false,
  2,
  'published'
),
(
  'creating-exceptional-tenant-experiences',
  'Creating Exceptional Tenant Experiences',
  'خلق تجارب استثنائية للمستأجرين',
  'The key elements of tenant satisfaction and how property managers can exceed expectations.',
  'العناصر الرئيسية لرضا المستأجر وكيف يمكن لمديري العقارات تجاوز التوقعات.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Tenant Relations',
  'علاقات المستأجرين',
  'Canterra Management',
  '2025-12-28',
  '6 min read',
  false,
  3,
  'published'
),
(
  'sustainable-building-practices-complete-guide',
  'Sustainable Building Practices: A Complete Guide',
  'ممارسات البناء المستدام: دليل كامل',
  'Implementing eco-friendly initiatives that benefit the environment, tenants, and your bottom line.',
  'تنفيذ مبادرات صديقة للبيئة تفيد البيئة والمستأجرين والنتيجة النهائية.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Sustainability',
  'الاستدامة',
  'Canterra Management',
  '2025-12-20',
  '7 min read',
  false,
  4,
  'published'
),
(
  '2026-real-estate-market-outlook',
  '2026 Real Estate Market Outlook',
  'توقعات سوق العقارات 2026',
  'Our analysis of market trends and predictions for the coming year in residential and commercial sectors.',
  'تحليلنا لاتجاهات السوق والتوقعات للعام المقبل في القطاعات السكنية والتجارية.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Market Analysis',
  'تحليل السوق',
  'Canterra Management',
  '2025-12-12',
  '8 min read',
  false,
  5,
  'published'
),
(
  'art-of-lease-negotiations',
  'The Art of Lease Negotiations',
  'فن التفاوض على الإيجار',
  'Strategies for creating win-win lease agreements that benefit both property owners and tenants.',
  'استراتيجيات لإنشاء اتفاقيات إيجار مربحة للجانبين تفيد أصحاب العقارات والمستأجرين.',
  'Full article content here...',
  'محتوى المقال الكامل هنا...',
  'Best Practices',
  'أفضل الممارسات',
  'Canterra Management',
  '2025-12-05',
  '5 min read',
  false,
  6,
  'published'
);
