-- Canterra Group Team Management Schema

-- Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  name_ar VARCHAR(255),
  title VARCHAR(255) NOT NULL,
  title_ar VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  bio TEXT,
  bio_ar TEXT,
  image_url VARCHAR(500),
  department VARCHAR(100),
  department_ar VARCHAR(100),
  specialties TEXT[],
  specialties_ar TEXT[],
  years_experience INTEGER,
  linkedin_url VARCHAR(500),
  featured BOOLEAN DEFAULT false,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_team_members_status ON team_members(status);
CREATE INDEX idx_team_members_department ON team_members(department);
CREATE INDEX idx_team_members_featured ON team_members(featured);
CREATE INDEX idx_team_members_display_order ON team_members(display_order);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Allow public to view active team members
CREATE POLICY "Anyone can view active team members" ON team_members
  FOR SELECT
  USING (status = 'active');

-- Allow authenticated users who are admins to insert team members
CREATE POLICY "Admins can insert team members" ON team_members
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() AND r.name = 'admin'
    )
  );

-- Allow authenticated users who are admins to update team members
-- Uses roles relationship that exists in the user_roles table
CREATE POLICY "Admins can update team members" ON team_members
  FOR UPDATE
  TO authenticated
  USING (
    -- Check if user has admin role
    (SELECT COUNT(*) FROM user_roles WHERE user_id = auth.uid() AND roles->>'name' = 'admin') > 0
    OR
    -- Alternative check: direct role relationship
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() 
      AND (ur.roles->>'name' = 'admin' OR ur.role_id IN (SELECT id FROM roles WHERE name = 'admin'))
    )
  )
  WITH CHECK (
    (SELECT COUNT(*) FROM user_roles WHERE user_id = auth.uid() AND roles->>'name' = 'admin') > 0
    OR
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() 
      AND (ur.roles->>'name' = 'admin' OR ur.role_id IN (SELECT id FROM roles WHERE name = 'admin'))
    )
  );

-- Allow authenticated users who are admins to delete team members
CREATE POLICY "Admins can delete team members" ON team_members
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid() AND r.name = 'admin'
    )
  );

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_team_members_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_team_members_updated_at_trigger ON team_members;
CREATE TRIGGER update_team_members_updated_at_trigger
  BEFORE UPDATE ON team_members
  FOR EACH ROW
  EXECUTE FUNCTION update_team_members_updated_at();
