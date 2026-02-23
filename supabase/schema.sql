-- Canterra Group Database Schema
-- Management Projects Table

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('Residential', 'Commercial', 'Mixed-Use')),
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50) NOT NULL,
  size VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  features TEXT[],
  amenities TEXT[],
  year_completed INTEGER,
  units INTEGER,
  sqft INTEGER,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
  featured BOOLEAN DEFAULT false,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_projects_type ON projects(type);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_city ON projects(city);

-- Project Images Table (for multiple images per project)
CREATE TABLE IF NOT EXISTS project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_images_project_id ON project_images(project_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO projects (title, type, location, city, state, size, description, features, amenities, year_completed, units, sqft, featured, status) VALUES
('The Meridian Tower', 'Commercial', 'Manhattan', 'New York', 'NY', '450,000 sq ft', 'A prestigious 40-story office tower in the heart of Midtown, home to Fortune 500 companies and innovative startups alike.', 
  ARRAY['24/7 Security', 'Conference Centers', 'Parking Garage', 'LEED Certified'], 
  ARRAY['Fitness Center', 'Cafeteria', 'Rooftop Terrace', 'Executive Lounge'], 
  2020, NULL, 450000, true, 'active'),

('Parkview Residences', 'Residential', 'Brooklyn', 'Brooklyn', 'NY', '200 Units', 'Luxury residential complex offering panoramic park views, premium amenities, and concierge services.',
  ARRAY['Park Views', 'Concierge', 'Pet-Friendly', 'Smart Building'],
  ARRAY['Pool', 'Gym', 'Yoga Studio', 'Children''s Playroom', 'Lounge'],
  2019, 200, 180000, true, 'active'),

('Harbor Point Complex', 'Mixed-Use', 'Jersey City', 'Jersey City', 'NJ', '320,000 sq ft', 'Waterfront development combining retail, office, and residential spaces in a vibrant community setting.',
  ARRAY['Waterfront', 'Multiple Entrances', 'Underground Parking', 'Public Transit Access'],
  ARRAY['Retail Spaces', 'Restaurant', 'Gym', 'Co-working Space'],
  2021, 120, 320000, true, 'active'),

('The Wellington', 'Residential', 'Upper East Side', 'New York', 'NY', '85 Units', 'Historic pre-war building meticulously restored and managed to the highest standards of luxury living.',
  ARRAY['Historic Architecture', 'Restored Facades', 'High Ceilings', 'Original Details'],
  ARRAY['Doorman', 'Elevator', 'Laundry', 'Storage'],
  1928, 85, 95000, false, 'active'),

('Commerce Plaza', 'Commercial', 'Stamford', 'Stamford', 'CT', '280,000 sq ft', 'Modern office campus featuring state-of-the-art amenities and sustainable building practices.',
  ARRAY['LEED Gold', 'EV Charging', 'Bike Storage', 'Natural Light'],
  ARRAY['Fitness Center', 'Cafe', 'Conference Rooms', 'Outdoor Spaces'],
  2022, NULL, 280000, false, 'active'),

('Riverside Gardens', 'Residential', 'Hoboken', 'Hoboken', 'NJ', '150 Units', 'Contemporary waterfront residences with stunning Manhattan skyline views and resort-style amenities.',
  ARRAY['Manhattan Views', 'Waterfront', 'Modern Luxury', 'Pet Spa'],
  ARRAY['Pool', 'Sun Deck', 'Gym', 'Concierge', 'Package Room'],
  2023, 150, 160000, true, 'active');

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public projects are viewable by everyone" 
  ON projects FOR SELECT 
  USING (status = 'active');

CREATE POLICY "Public project images are viewable by everyone"
  ON project_images FOR SELECT
  USING (true);


-- Admin policies (requires admin role from users table)
CREATE POLICY "Admins can do everything with projects"
  ON projects FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() 
      AND r.name = 'admin'
    )
  );

CREATE POLICY "Admins can do everything with project images"
  ON project_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() 
      AND r.name = 'admin'
    )
  );

