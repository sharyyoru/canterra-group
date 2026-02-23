# Canterra Group

A modern Next.js website for Canterra Group featuring two sub-brands: **Canterra Properties** (real estate) and **Canterra Management** (property management services).

## Brand Overview

**The Four Cs:** Craftsmanship, Commitment, Care, and Confidence

**Brand Colors:**
- Charcoal: `#382F2F`
- Orange: `#EE5246`
- Light Clay: `#D6D3D2`

**Voice:** Quality, meticulous attention to detail, and a commitment to excellence.

Detailed standards are documented in:
- [BRAND_GUIDELINES_MANAGEMENT.md](./BRAND_GUIDELINES_MANAGEMENT.md)
- [BRAND_GUIDELINES_PROPERTIES.md](./BRAND_GUIDELINES_PROPERTIES.md)

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Group landing page (gateway)
│   ├── management/                 # Canterra Management section
│   │   ├── page.tsx               # Management home
│   │   ├── about/                 # About page
│   │   ├── services/              # Services page
│   │   ├── projects/              # Projects gallery
│   │   ├── blog/                  # Industry insights
│   │   └── contact/               # Contact page
│   ├── properties/                 # Canterra Properties section
│   │   ├── page.tsx               # Properties home
│   │   ├── search/                # Property search with filters
│   │   ├── [id]/                  # Property details page
│   │   ├── residential/           # Residential listings
│   │   ├── commercial/            # Commercial listings
│   │   └── contact/               # Contact page
│   └── api/
│       └── leads/                  # Lead form API endpoint
├── components/
│   ├── shared/                     # Shared components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── LeadForm.tsx
│   ├── properties/                 # Property-specific components
│   │   ├── PropertyCard.tsx
│   │   └── PropertySearch.tsx
│   └── icons/
│       └── FourCsIcon.tsx         # Four Cs brand icon
└── lib/
    └── properties.ts               # Property data and utilities
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database (choose one)
DATABASE_URL=mysql://user:password@localhost:3306/canterra_db

# Or Supabase (recommended for Vercel)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Features

- **Gateway Landing Page** - Elegant entry point with two clear paths
- **Property Search** - Filter by address, price, amenities, space, type
- **Property Listings** - Cards with title, image, address, price
- **Property Details** - Image gallery, description, amenities, lead form
- **Management Services** - Service pages, project gallery, blog
- **Lead Forms** - Functional forms connected to API
- **Responsive Design** - Mobile-first, works on all devices
- **Brand Consistency** - Follows Canterra brand guidelines

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/canterra-group)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Database Setup

### Option 1: Supabase (Recommended)

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Create a `leads` table:

```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  interest TEXT,
  message TEXT,
  property_id TEXT,
  property_title TEXT,
  source TEXT DEFAULT 'website',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

3. Add Supabase credentials to `.env.local`

### Option 2: MySQL

1. Create a MySQL database
2. Run the schema migration
3. Add `DATABASE_URL` to `.env.local`

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (mocking F37 Ginger Pro)
- **Deployment:** Vercel-ready
