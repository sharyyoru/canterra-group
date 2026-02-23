# Admin Back Office - Project Management

Complete admin interface for managing Canterra Management projects.

## Routes

### Main Admin Dashboard
- **Route**: `/admin`
- **File**: `src/app/admin/page.tsx`
- Overview dashboard with links to all management sections

### Admin Login
- **Route**: `/admin/login`
- **File**: `src/app/admin/login/page.tsx`
- Secure login with role-based authentication

### Projects Management
- **Route**: `/admin/projects`
- **File**: `src/app/admin/projects/page.tsx`
- List all projects with search and filter
- View statistics (total, by type, featured)
- Delete projects (soft delete)

### Services Management
- **Route**: `/admin/services`
- **File**: `src/app/admin/services/page.tsx`
- Manage service offerings and ordering
- Create, edit, and delete services
- Set status (active/inactive)

### Properties Management
- **Route**: `/admin/properties`
- **File**: `src/app/admin/properties/page.tsx`
- Manage listings, pricing, status, and featured flag
- Create, edit, and delete properties

### Create New Project
- **Route**: `/admin/projects/new`
- **File**: `src/app/admin/projects/new/page.tsx`
- Form to create new projects with all fields

### Edit Project
- **Route**: `/admin/projects/edit/[id]`
- **File**: `src/app/admin/projects/edit/[id]/page.tsx`
- Update existing project information

## Features

### Projects List Page
- **Search**: Search by title, location, or city
- **Filter**: Filter by project type (Residential, Commercial, Mixed-Use)
- **Statistics Dashboard**:
  - Total projects count
  - Residential projects count
  - Commercial projects count
  - Featured projects count
- **Table View**: Displays all projects with:
  - Project title
  - Type
  - Location (City, State)
  - Size
  - Status (Active/Inactive/Archived)
  - Quick actions (Edit/Delete)

### Create/Edit Project Form
- **Required Fields**:
  - Title
  - Type (Residential, Commercial, Mixed-Use)
  - Location/District
  - City
  - State
  - Size
  - Description

- **Optional Fields**:
  - Features (one per line)
  - Amenities (one per line)
  - Year Completed
  - Units (for residential)
  - Square Feet
  - Status (Active, Inactive, Archived)
  - Featured (checkbox)

### Services Management
- **Service List**: Displays title, slug, order, status, and summary
- **Create/Edit Form**:
   - Title
   - Slug
   - Summary
   - Features (one per line)
   - Display order
   - Status (Active/Inactive)

### Properties Management
- **Property List**: Displays title, type, location, price, status, and featured badge
- **Create/Edit Form**:
   - Title, address, city, state, zip code
   - Price, type, category
   - Bedrooms, bathrooms, square feet, year built
   - Description
   - Features, amenities, images (one per line)
   - Status (Available/Pending/Sold)
   - Featured (checkbox)

### Security
- All admin pages require authentication
- Role-based access control (requires 'admin' role)
- Automatic redirect to login if not authenticated
- Session validation on page load

## Database Integration

Uses Supabase with the following functions from `src/lib/projects.ts`:

- `getProjects()` - Fetch all active projects
- `getProjectById(id)` - Get single project
- `createProject(data)` - Create new project
- `updateProject(id, updates)` - Update project
- `deleteProject(id)` - Soft delete (sets status to 'archived')

## Usage

### Access Admin Panel
1. Navigate to `/admin/login`
2. Sign in with admin credentials
3. Click "Projects Management" from dashboard

### Create a Project
1. Go to `/admin/projects`
2. Click "+ Add New Project"
3. Fill in the form
4. Click "Create Project"

### Edit a Project
1. Go to `/admin/projects`
2. Click "Edit" next to the project
3. Modify fields
4. Click "Update Project"

### Delete a Project
1. Go to `/admin/projects`
2. Click "Delete" next to the project
3. Confirm deletion
4. Project status is set to 'archived'

## Styling

All admin pages use:
- Light clay background (`bg-light-clay/30`)
- White cards with shadows
- Orange accent color for links and buttons
- Consistent button styles (`btn-primary`, `btn-secondary`)
- Responsive grid layouts

## Brand Checklist (CMS/Admin)

Use this quick checklist before publishing or updating any page content:

- **Voice & Tone:** Keep copy professional, refined, and service-oriented; avoid hype and slang.
- **Four Cs Alignment:** Ensure messaging reflects craftsmanship, commitment, care, or confidence.
- **Color Consistency:** Use only approved brand tokens (`charcoal`, `orange`, `light-clay`, `white`).
- **CTA Consistency:** Keep primary actions clear and action-led; use standard button treatments.
- **Typography & Readability:** Use clear heading hierarchy and concise paragraph blocks.
- **Accessibility:** Verify readable contrast and clear link/button labels.
- **Final QA:** Check mobile layout, spacing consistency, and spelling/grammar before publish.

For full standards, refer to:
- `BRAND_GUIDELINES_MANAGEMENT.md`
- `BRAND_GUIDELINES_PROPERTIES.md`

## Next Steps

### Additional Features to Implement:
1. **Image Upload**: 
   - Integrate Supabase Storage
   - Multiple images per project
   - Drag-and-drop image ordering

2. **Bulk Actions**:
   - Select multiple projects
   - Bulk delete/archive
   - Bulk status update

3. **Export/Import**:
   - Export projects to CSV
   - Import projects from CSV

4. **Activity Log**:
   - Track who created/edited projects
   - Show edit history

5. **Advanced Filtering**:
   - Filter by city
   - Filter by year completed
   - Filter by featured status
   - Date range filters

6. **Analytics**:
   - Project views
   - Popular project types
   - Geographic distribution

## File Structure

```
src/app/admin/
├── page.tsx                    # Main dashboard
├── login/
│   └── page.tsx               # Login page
└── projects/
    ├── page.tsx               # Projects list
    ├── new/
    │   └── page.tsx          # Create new project
    └── edit/
        └── [id]/
            └── page.tsx      # Edit project
└── services/
   └── page.tsx               # Services management
└── properties/
   └── page.tsx               # Properties management

src/lib/
├── projects.ts               # Project API functions
├── services.ts               # Services API functions
├── propertiesAdmin.ts        # Properties API functions
└── supabaseClient.ts        # Supabase client

supabase/
├── schema.sql               # Database schema
├── services.sql             # Services schema
└── properties.sql           # Properties schema
```

## Testing

After setting up the database:

1. Create an admin user in Supabase
2. Assign 'admin' role
3. Login at `/admin/login`
4. Navigate to `/admin/projects`
5. Create, edit, and manage projects

## Troubleshooting

### Can't access admin pages
- Verify user has 'admin' role in database
- Check Supabase environment variables
- Clear browser cookies and try again

### Projects not loading
- Verify database schema is set up correctly
- Check browser console for errors
- Verify RLS policies are enabled

### Can't create/edit projects
- Verify user has admin role
- Check Supabase policies
- Verify all required fields are filled
