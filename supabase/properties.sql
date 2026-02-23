-- Canterra Group Properties Schema

-- Amenities Table
CREATE TABLE IF NOT EXISTS amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  icon VARCHAR(50),
  description TEXT,
  category VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_amenities_name ON amenities(name);
CREATE INDEX IF NOT EXISTS idx_amenities_category ON amenities(category);

-- Properties Table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50) NOT NULL,
  zip_code VARCHAR(20) NOT NULL,
  price NUMERIC(12, 0) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('residential', 'commercial')),
  category VARCHAR(100) NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  sqft INTEGER NOT NULL,
  description TEXT NOT NULL,
  features TEXT[],
  featured BOOLEAN DEFAULT false,
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'pending', 'sold')),
  year_built INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Property Amenities Junction Table (many-to-many)
CREATE TABLE IF NOT EXISTS property_amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(property_id, amenity_id)
);

CREATE INDEX IF NOT EXISTS idx_property_amenities_property_id ON property_amenities(property_id);
CREATE INDEX IF NOT EXISTS idx_property_amenities_amenity_id ON property_amenities(amenity_id);

CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(type);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(featured);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at for properties
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger to automatically update updated_at for amenities
CREATE TRIGGER update_amenities_updated_at
  BEFORE UPDATE ON amenities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_amenities ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public properties are viewable by everyone"
  ON properties FOR SELECT
  USING (status = 'available');

CREATE POLICY "Public amenities are viewable by everyone"
  ON amenities FOR SELECT
  USING (true);

CREATE POLICY "Public property amenities are viewable by everyone"
  ON property_amenities FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM properties p 
      WHERE p.id = property_amenities.property_id 
      AND p.status = 'available'
    )
  );

-- Admin policies (requires admin role from users table)
CREATE POLICY "Admins can do everything with properties"
  ON properties FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

CREATE POLICY "Admins can do everything with amenities"
  ON amenities FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

CREATE POLICY "Admins can do everything with property amenities"
  ON property_amenities FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

-- Insert sample amenities
INSERT INTO amenities (name, category, description, icon) VALUES
  ('Swimming Pool', 'Recreation', 'Olympic-size swimming pool with heated water', 'waves'),
  ('Fitness Center', 'Wellness', 'State-of-the-art gym with modern equipment', 'dumbbell'),
  ('Rooftop Terrace', 'Outdoor', 'Panoramic rooftop with lounge areas', 'sun'),
  ('Parking', 'Convenience', 'Covered parking garage with security', 'car'),
  ('Concierge Service', 'Service', '24/7 concierge desk', 'user-headset'),
  ('Pet Spa', 'Pet Services', 'Professional pet grooming and care facility', 'paw'),
  ('Co-working Space', 'Work', 'High-speed internet and meeting rooms', 'briefcase'),
  ('Yoga Studio', 'Wellness', 'Dedicated yoga and meditation studio', 'feather'),
  ('Restaurant', 'Dining', 'On-site restaurant and cafe', 'utensils'),
  ('Laundry Room', 'Convenience', 'Modern laundry facilities on each floor', 'clothes'),
  ('Conference Room', 'Work', 'Professional conference room with AV equipment', 'presentation'),
  ('Doorman Service', 'Service', '24/7 professional doorman', 'door-open'),
  ('Elevator Service', 'Convenience', 'Fast, modern elevator system', 'box'),
  ('Storage Unit', 'Storage', 'Climate-controlled storage units', 'box-archive'),
  ('Garden', 'Outdoor', 'Landscaped community garden', 'leaf')
ON CONFLICT (name) DO NOTHING;

