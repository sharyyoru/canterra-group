# CMS About Page Setup Guide

## Overview
This document describes the complete CMS system created for managing the About page content at `http://localhost:3000/management/about`.

## What Was Created

### 1. Database Table (`supabase/cms_about_page.sql`)
A new SQL migration file that creates the `cms_about_page` table with the following structure:

**Main Fields:**
- **Hero Section:** Title and subtitle (EN & AR)
- **Our Story Section:** Section title, heading, and 3 paragraphs (EN & AR)
- **Mission & Values:** Title, subtitle, description (EN & AR)
- **Values Data:** JSON array of values with title and description
- **Expertise Section:** Title and subtitle (EN & AR)
- **Team Section:** Title and subtitle (EN & AR)
- **Why Us Section:** Title and subtitle (EN & AR)
- **Status:** Published/Draft/Archived
- **Timestamps:** Created and updated dates

**Features:**
- Row Level Security (RLS) enabled
- Public can read published content
- Only authenticated admin users can edit
- Support for bilingual (English & Arabic) content

### 2. TypeScript Types and Functions (`src/lib/cms.ts`)

**New Interface:** `CMSAboutPage`
- Complete typing for the About page content
- Includes all fields with optional Arabic translations

**New Functions:**
- `getAboutPagePublic()` - Retrieves published content for public display
- `getAboutPageAdmin()` - Retrieves content for admin editing
- `updateAboutPage()` - Updates the About page content

### 3. Admin Back Office (`src/app/admin/cms/about/page.tsx`)

**Location:** `http://localhost:3000/admin/cms/about`

**Features:**
- Tab-based interface for managing different sections
- Bilingual content editing (English & Arabic)
- Real-time form updates
- Save/reset functionality
- Admin authentication check
- Security verification against user roles

**Tabs:**
1. Hero Section - Hero title and subtitle
2. Our Story - Story content with 3 paragraphs
3. Mission & Values - Mission statement and values
4. Expertise - Expertise section content
5. Team - Team section content
6. Why Us - Why choose us section

### 4. Front Office Page (`src/app/management/about/page.tsx`)

**Location:** `http://localhost:3000/management/about`

**Features:**
- Automatically loads content from CMS database
- Falls back to default values if content not found
- Bilingual ready (displays based on content)
- Client-side rendering for dynamic content
- Loading state handling

**Sections Populated from CMS:**
- Hero section with dynamic title
- Our story with dynamic paragraphs
- Mission & values with dynamic items
- All with CMS-controlled content

### 5. API Initialization Endpoint

**Location:** `POST /api/cms/about/init`

**Purpose:** Initialize the About page with default content if it doesn't exist

**Usage:**
```bash
curl -X POST http://localhost:3000/api/cms/about/init
```

## How to Use

### 1. Setup Database

Run the SQL migration in your Supabase dashboard:
```sql
-- Copy contents of supabase/cms_about_page.sql
-- Execute in SQL editor in Supabase dashboard
```

Or initialize the endpoint:
```bash
curl -X POST http://localhost:3000/api/cms/about/init
```

### 2. Access Admin Panel

1. Navigate to: `http://localhost:3000/admin/cms/about`
2. Login with admin credentials
3. You'll see tabs for each section
4. Edit content in English or Arabic
5. Click "Save Changes"

### 3. View Published Content

1. Navigate to: `http://localhost:3000/management/about`
2. Content automatically loads from CMS database
3. Changes from admin panel appear immediately

## File Structure

```
supabase/
  cms_about_page.sql          # Database migration

src/
  app/
    admin/
      cms/
        about/
          page.tsx             # Admin edit interface
    management/
      about/
        page.tsx               # Public display page
    api/
      cms/
        about/
          init/
            route.ts           # Initialization endpoint
  lib/
    cms.ts                      # Types and database functions (updated)
```

## Navigation Updates

The admin CMS section now shows both:
- Landing Page link (existing)
- About Page link (new)

Navigate between them in the admin panel.

## Key Features

✅ **Bilingual Support** - English and Arabic content
✅ **Admin Dashboard** - Easy-to-use tabbed interface
✅ **Row Level Security** - Data protected by user roles
✅ **Public/Draft/Archived** - Content status management
✅ **Real-time Updates** - Changes appear immediately on frontend
✅ **Default Values** - Fallback content if CMS is empty
✅ **Responsive Design** - Works on all devices

## API Endpoints to Manage

### Public API
- GET `/api/management/about` - Get published about content

### Admin API
- POST `/api/cms/about/init` - Initialize default content

## Database Permissions

The RLS policies ensure:
1. **Public Users:** Can only read published content
2. **Admin Users:** Can read, update, and create content
3. **Content Status:** Draft/archived content hidden from public

## Content Sections

| Section | Fields | AR Support |
|---------|--------|-----------|
| Hero | Title, Subtitle | ✅ Yes |
| Story | Title, Heading, 3 Paragraphs | ✅ Yes |
| Mission | Title, Subtitle, Description | ✅ Yes |
| Values | JSON array with titles & descriptions | ✅ Yes |
| Expertise | Title, Subtitle | ✅ Yes |
| Team | Title, Subtitle | ✅ Yes |
| Why Us | Title, Subtitle | ✅ Yes |

## Testing Checklist

- [ ] Database table created successfully
- [ ] Admin can login to `/admin/cms/about`
- [ ] Admin can edit each section
- [ ] Save changes works
- [ ] Reset button works
- [ ] Front office displays saved content
- [ ] Bilingual content works
- [ ] Public users cannot edit
- [ ] Draft content hidden from public
- [ ] Navigation links work

## Troubleshooting

**Issue:** "No about page found" error
- **Solution:** Run the initialization endpoint: `POST /api/cms/about/init`

**Issue:** Admin can't access edit page
- **Solution:** Verify user has 'admin' role in user_roles table

**Issue:** Content not appearing on frontend
- **Solution:** Check content status is 'published' in database

**Issue:** Arabic text not displaying correctly
- **Solution:** Ensure database and app use UTF-8 encoding
