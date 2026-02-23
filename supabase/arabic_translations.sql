-- Add Arabic translation fields to services table
ALTER TABLE services
ADD COLUMN title_ar TEXT,
ADD COLUMN summary_ar TEXT,
ADD COLUMN features_ar TEXT[] DEFAULT '{}';

-- Add Arabic translation fields to amenities table
ALTER TABLE amenities
ADD COLUMN name_ar TEXT,
ADD COLUMN description_ar TEXT,
ADD COLUMN category_ar TEXT;

-- Add Arabic translation fields to projects table
ALTER TABLE projects
ADD COLUMN title_ar TEXT,
ADD COLUMN description_ar TEXT,
ADD COLUMN location_ar TEXT;

-- Add Arabic translation fields to properties table
ALTER TABLE properties
ADD COLUMN title_ar TEXT,
ADD COLUMN description_ar TEXT,
ADD COLUMN category_ar TEXT,
ADD COLUMN address_ar TEXT,
ADD COLUMN city_ar TEXT,
ADD COLUMN features_ar TEXT[] DEFAULT '{}';

-- Create indexes for Arabic fields to improve search performance
CREATE INDEX idx_services_title_ar ON services(title_ar);
CREATE INDEX idx_amenities_name_ar ON amenities(name_ar);
CREATE INDEX idx_projects_title_ar ON projects(title_ar);
CREATE INDEX idx_properties_title_ar ON properties(title_ar);
CREATE INDEX idx_properties_city_ar ON properties(city_ar);

-- Add comment to track when Arabic translations were added
COMMENT ON COLUMN services.title_ar IS 'Arabic translation of service title';
COMMENT ON COLUMN services.summary_ar IS 'Arabic translation of service summary';
COMMENT ON COLUMN services.features_ar IS 'Arabic translation of service features array';

COMMENT ON COLUMN amenities.name_ar IS 'Arabic translation of amenity name';
COMMENT ON COLUMN amenities.description_ar IS 'Arabic translation of amenity description';
COMMENT ON COLUMN amenities.category_ar IS 'Arabic translation of amenity category';

COMMENT ON COLUMN projects.title_ar IS 'Arabic translation of project title';
COMMENT ON COLUMN projects.description_ar IS 'Arabic translation of project description';
COMMENT ON COLUMN projects.location_ar IS 'Arabic translation of project location';

COMMENT ON COLUMN properties.title_ar IS 'Arabic translation of property title';
COMMENT ON COLUMN properties.description_ar IS 'Arabic translation of property description';
COMMENT ON COLUMN properties.category_ar IS 'Arabic translation of property category';
COMMENT ON COLUMN properties.address_ar IS 'Arabic translation of property address';
COMMENT ON COLUMN properties.city_ar IS 'Arabic translation of property city';
COMMENT ON COLUMN properties.features_ar IS 'Arabic translation of property features array';
