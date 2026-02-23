# Database Setup for Canterra Group

## Projects Management Database

This document explains how to set up the database for the Canterra Management projects functionality.

## Prerequisites

- Supabase project set up
- Environment variables configured:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Setup Instructions

### 1. Run the Schema SQL

Connect to your Supabase project and run the SQL script:

1. Go to your Supabase Dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase/schema.sql`
4. Paste and execute the SQL

This will create:
- `projects` table - Main projects/properties table
- `project_images` table - Multiple images per project
- Indexes for performance
- Row Level Security (RLS) policies
- Sample data (6 projects)

### 2. Database Tables

#### Projects Table
```sql
- id: UUID (Primary Key)
- title: VARCHAR(255)
- type: VARCHAR(50) - 'Residential' | 'Commercial' | 'Mixed-Use'
- location: VARCHAR(255)
- city: VARCHAR(100)
- state: VARCHAR(50)
- size: VARCHAR(100)
- description: TEXT
- features: TEXT[]
- amenities: TEXT[]
- year_completed: INTEGER
- units: INTEGER (for residential)
- sqft: INTEGER
- status: VARCHAR(50) - 'active' | 'inactive' | 'archived'
- featured: BOOLEAN
- image_url: TEXT
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

#### Project Images Table
```sql
- id: UUID (Primary Key)
- project_id: UUID (Foreign Key -> projects.id)
- image_url: TEXT
- caption: TEXT
- display_order: INTEGER
- created_at: TIMESTAMPTZ
```

### 3. Security (RLS Policies)

The database includes Row Level Security:

**Public Access:**
- Read access to all active projects
- Read access to all project images

**Admin Access:**
- Full CRUD operations on projects and images
- Requires 'admin' role in the users/roles system

### 4. Using the Projects API

Import and use the functions from `src/lib/projects.ts`:

```typescript
import { getProjects, getFeaturedProjects, filterProjects } from '@/lib/projects';

// Fetch all active projects
const projects = await getProjects();

// Fetch featured projects
const featured = await getFeaturedProjects();

// Filter projects
const filtered = await filterProjects({
  type: 'Residential',
  city: 'New York',
  search: 'luxury'
});
```

### 5. Admin Functions

For admin operations (requires authentication):

```typescript
import { 
  createProject, 
  updateProject, 
  deleteProject,
  addProjectImage 
} from '@/lib/projects';

// Create a new project
const newProject = await createProject({
  title: 'New Development',
  type: 'Residential',
  location: 'Manhattan',
  city: 'New York',
  state: 'NY',
  size: '100 Units',
  description: 'Luxury apartments...',
  features: ['Rooftop', 'Gym'],
  amenities: ['Pool', 'Concierge'],
  status: 'active',
  featured: true
});

// Update project
await updateProject(projectId, { featured: false });

// Delete project (soft delete)
await deleteProject(projectId);
```

## Next Steps

1. **Update the Projects Page**: Modify `src/app/management/projects/page.tsx` to use the database instead of hardcoded data
2. **Add Filtering**: Implement dynamic filtering UI
3. **Admin Interface**: Create admin pages for managing projects
4. **Image Upload**: Integrate image storage (Supabase Storage) for project images

## Sample Data

The schema includes 6 sample projects:
- The Meridian Tower (Commercial)
- Parkview Residences (Residential)
- Harbor Point Complex (Mixed-Use)
- The Wellington (Residential)
- Commerce Plaza (Commercial)
- Riverside Gardens (Residential)

## Testing

After running the schema:

```typescript
// Test in Next.js page or API route
import { getProjects } from '@/lib/projects';

const projects = await getProjects();
console.log(projects); // Should return 6 projects
```

## Troubleshooting

- **RLS Errors**: Ensure policies are enabled and user has proper permissions
- **Connection Issues**: Verify environment variables are set correctly
- **Admin Access**: Ensure admin users have the 'admin' role in the database
