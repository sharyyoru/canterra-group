-- CMS for Properties Contact Page
-- This table stores all editable content for the properties/contact page

-- Drop existing table if it exists
DROP TABLE IF EXISTS cms_properties_contact CASCADE;

-- Create the table
CREATE TABLE cms_properties_contact (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Hero Section
  hero_badge VARCHAR(100),
  hero_badge_ar VARCHAR(100),
  hero_title TEXT,
  hero_title_ar TEXT,
  hero_description TEXT,
  hero_description_ar TEXT,
  
  -- Contact Info Section
  section_title VARCHAR(200),
  section_title_ar VARCHAR(200),
  
  -- Sales Office
  office_title VARCHAR(200),
  office_title_ar VARCHAR(200),
  office_address TEXT,
  office_address_ar TEXT,
  
  -- Phone Numbers
  phone_title VARCHAR(200),
  phone_title_ar VARCHAR(200),
  phone_sales VARCHAR(100),
  phone_general VARCHAR(100),
  
  -- Email Addresses
  email_title VARCHAR(200),
  email_title_ar VARCHAR(200),
  email_sales VARCHAR(200),
  email_info VARCHAR(200),
  
  -- Office Hours
  hours_title VARCHAR(200),
  hours_title_ar VARCHAR(200),
  hours_weekday TEXT,
  hours_weekday_ar TEXT,
  hours_saturday TEXT,
  hours_saturday_ar TEXT,
  hours_sunday TEXT,
  hours_sunday_ar TEXT,
  
  -- Private Viewings
  viewing_title VARCHAR(200),
  viewing_title_ar VARCHAR(200),
  viewing_description TEXT,
  viewing_description_ar TEXT,
  
  -- Contact Form Section
  form_title VARCHAR(200),
  form_title_ar VARCHAR(200),
  form_description TEXT,
  form_description_ar TEXT,
  
  -- Metadata
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default content
INSERT INTO cms_properties_contact (
  hero_badge, hero_badge_ar,
  hero_title, hero_title_ar,
  hero_description, hero_description_ar,
  section_title, section_title_ar,
  office_title, office_title_ar,
  office_address, office_address_ar,
  phone_title, phone_title_ar,
  phone_sales, phone_general,
  email_title, email_title_ar,
  email_sales, email_info,
  hours_title, hours_title_ar,
  hours_weekday, hours_weekday_ar,
  hours_saturday, hours_saturday_ar,
  hours_sunday, hours_sunday_ar,
  viewing_title, viewing_title_ar,
  viewing_description, viewing_description_ar,
  form_title, form_title_ar,
  form_description, form_description_ar
) VALUES (
  'Contact Us', 'اتصل بنا',
  'Let''s Find Your Perfect Property', 'دعنا نجد العقار المثالي لك',
  'Whether you''re buying, selling, or simply exploring options, our team is ready to assist you in finding the perfect property.', 
  'سواء كنت تشتري أو تبيع أو تستكشف الخيارات ببساطة، فريقنا جاهز لمساعدتك في العثور على العقار المثالي.',
  'Get in Touch', 'تواصل معنا',
  'Sales Office', 'مكتب المبيعات',
  '123 Architecture Avenue
Suite 500
New York, NY 10001',
  'شارع العمارة 123
جناح 500
نيويورك، نيويورك 10001',
  'Phone', 'الهاتف',
  '+1 (555) 123-4567',
  '+1 (555) 123-4568',
  'Email', 'البريد الإلكتروني',
  'sales@canterraproperties.com',
  'info@canterraproperties.com',
  'Office Hours', 'ساعات العمل',
  'Monday - Friday: 9:00 AM - 7:00 PM',
  'الإثنين - الجمعة: 9:00 صباحًا - 7:00 مساءً',
  'Saturday: 10:00 AM - 5:00 PM',
  'السبت: 10:00 صباحًا - 5:00 مساءً',
  'Sunday: By Appointment',
  'الأحد: بالموعد',
  'Private Viewings', 'المعاينات الخاصة',
  'Schedule a private viewing of any property at your convenience. Our team will arrange everything.',
  'حدد موعدًا لمعاينة خاصة لأي عقار في الوقت المناسب لك. سيقوم فريقنا بترتيب كل شيء.',
  'Send Us a Message', 'أرسل لنا رسالة',
  'Tell us about your property requirements and a member of our team will be in touch within 24 hours.',
  'أخبرنا عن متطلبات الممتلكات الخاصة بك وسيتواصل معك أحد أعضاء فريقنا في غضون 24 ساعة.'
);

-- Enable RLS
ALTER TABLE cms_properties_contact ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access" ON cms_properties_contact
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated users to update" ON cms_properties_contact
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Create index
CREATE INDEX idx_cms_properties_contact_updated ON cms_properties_contact(updated_at DESC);

-- Add comment
COMMENT ON TABLE cms_properties_contact IS 'CMS content for the properties contact page';
