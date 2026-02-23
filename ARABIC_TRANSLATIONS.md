# Arabic Translations Implementation Guide

This documentation explains how the Arabic translation fields have been added to the Canterra Group system.

## Database Changes

### New SQL Migration: `arabic_translations.sql`

The following Arabic fields have been added to existing tables:

#### Services Table
- `title_ar` (TEXT) - Arabic translation of service title
- `summary_ar` (TEXT) - Arabic translation of service summary
- `features_ar` (TEXT[]) - Arabic translation of service features array

#### Amenities Table
- `name_ar` (TEXT) - Arabic translation of amenity name
- `category_ar` (TEXT) - Arabic translation of category
- `description_ar` (TEXT) - Arabic translation of amenity description

#### Projects Table
- `title_ar` (TEXT) - Arabic translation of project title
- `description_ar` (TEXT) - Arabic translation of project description
- `location_ar` (TEXT) - Arabic translation of project location

#### Properties Table
- `title_ar` (TEXT) - Arabic translation of property title
- `description_ar` (TEXT) - Arabic translation of property description
- `category_ar` (TEXT) - Arabic translation of property category
- `address_ar` (TEXT) - Arabic translation of property address
- `city_ar` (TEXT) - Arabic translation of property city
- `features_ar` (TEXT[]) - Arabic translation of property features array

All fields are **optional** (nullable) to maintain backward compatibility.

## Type Definitions

### New File: `src/lib/types/arabic.ts`

Provides TypeScript interfaces for each model with Arabic fields:

```typescript
// Example interfaces:
- ServiceWithArabic
- AmenityWithArabic
- ProjectWithArabic
- PropertyWithArabic
```

## Utility Functions

### New File: `src/lib/arabicTranslations.ts`

Provides helper functions for Arabic operations:

#### Update Functions
```typescript
updateServiceWithArabic(id, { title, title_ar, summary, summary_ar, ... })
updateAmenityWithArabic(id, { name, name_ar, category, category_ar, ... })
updateProjectWithArabic(id, { title, title_ar, description, description_ar, ... })
updatePropertyWithArabic(id, { title, title_ar, address, address_ar, ... })
```

#### Fetch Functions
```typescript
getServicesWithArabic()    // Get all services with Arabic fields
getAmenitiesWithArabic()   // Get all amenities with Arabic fields
getProjectsWithArabic()    // Get all projects with Arabic fields
getPropertiesWithArabic()  // Get all properties with Arabic fields
```

#### Search Functions
```typescript
searchServicesArabic(query)      // Search by Arabic title/summary
searchAmenitiesArabic(query)     // Search by Arabic name/category/description
searchPropertiesArabic(query)    // Search by Arabic fields
```

#### Helper Functions
```typescript
getBilingualText(enText, arText)       // Returns { en, ar } object
getBilingualArray(enArray, arArray)    // Returns { en, ar } array object
```

## Usage Examples

### Updating an Item with Arabic Translation

```typescript
import { updatePropertyWithArabic } from '@/lib/arabicTranslations';

await updatePropertyWithArabic(propertyId, {
  title: 'Luxury Penthouse',
  title_ar: 'شقة فاخرة بنطهاوس',
  description: 'Modern luxury apartment',
  description_ar: 'شقة حديثة فاخرة',
  city: 'Dubai',
  city_ar: 'دبي',
});
```

### Fetching with Arabic Data

```typescript
import { getPropertiesWithArabic } from '@/lib/arabicTranslations';

const properties = await getPropertiesWithArabic();
// Each property now includes: title_ar, description_ar, city_ar, etc.
```

### Searching in Arabic

```typescript
import { searchPropertiesArabic } from '@/lib/arabicTranslations';

const results = await searchPropertiesArabic('دبي'); // Search for "Dubai" in Arabic
```

### Formatting Bilingual Content

```typescript
import { getBilingualText } from '@/lib/arabicTranslations';

const title = getBilingualText(property.title, property.title_ar);
// Returns: { en: 'Luxury Penthouse', ar: 'شقة فاخرة بنطهاوس' }
```

## Database Indexes

The following indexes have been created for better search performance:

```sql
- idx_services_title_ar
- idx_amenities_name_ar
- idx_projects_title_ar
- idx_properties_title_ar
- idx_properties_city_ar
```

## Admin Panel Updates

To enable Arabic translations in the admin panel, you should:

1. **Update form fields** in admin pages (services, amenities, projects, properties)
   - Add separate input fields for Arabic translations
   - Optional fields, can be left blank for English-only content

2. **Example form structure**:
   ```
   Title: [English input field]
   Title (Arabic): [Arabic input field]
   
   Description: [English textarea]
   Description (Arabic): [Arabic textarea]
   ```

3. **Update submission handlers** to include Arabic fields:
   ```typescript
   const payload = {
     title: form.title,
     title_ar: form.title_ar,
     description: form.description,
     description_ar: form.description_ar,
   };
   ```

## Frontend Display

When displaying content on the front-end:

```typescript
// Detect user language preference
const isArabic = userLanguage === 'ar';

// Display appropriate content
const displayTitle = isArabic ? property.title_ar || property.title : property.title;
const displayDescription = isArabic ? property.description_ar || property.description : property.description;
```

## Migration Notes

- All Arabic fields are **optional** - existing data is unaffected
- No RLS policy changes needed - inherits from existing table policies
- Backward compatible - existing queries still work
- New queries can opt-in to Arabic fields

## Next Steps

1. Run the `arabic_translations.sql` migration in Supabase
2. Update admin form components to include Arabic input fields
3. Create language switcher component for frontend
4. Implement translation UI in admin panel
5. Add language preference to user settings

## Support for Future Models

To add Arabic translations to new models:

1. Add columns with `_ar` suffix to the table
2. Add types to `src/lib/types/arabic.ts`
3. Add update/get functions to `src/lib/arabicTranslations.ts`
4. Add indexes for Arabic search columns
