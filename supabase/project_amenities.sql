-- Project Amenities Migration
-- Creates a junction table to link projects with amenities (same as properties)
-- This allows projects to use the same amenities system as properties

-- Project Amenities Junction Table (many-to-many)
CREATE TABLE IF NOT EXISTS project_amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, amenity_id)
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_project_amenities_project_id ON project_amenities(project_id);
CREATE INDEX IF NOT EXISTS idx_project_amenities_amenity_id ON project_amenities(amenity_id);

-- Enable Row Level Security (RLS)
ALTER TABLE project_amenities ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public project amenities are viewable by everyone"
  ON project_amenities FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM projects p 
      WHERE p.id = project_amenities.project_id 
      AND p.status = 'active'
    )
  );

-- Admin policies (requires admin role from users table)
CREATE POLICY "Admins can do everything with project amenities"
  ON project_amenities FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON ur.role_id = r.id
      WHERE ur.user_id = auth.uid()
      AND r.name = 'admin'
    )
  );

-- Note: The old 'amenities TEXT[]' field in projects table can be kept for backward compatibility
-- or removed after migrating data if needed. For now, it remains intact.
