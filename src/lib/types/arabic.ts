// Type definitions for Arabic translation support
// This file documents the additional Arabic fields added to existing tables

export interface ServiceWithArabic {
  id: string;
  title: string;
  title_ar?: string;
  slug: string;
  summary: string;
  summary_ar?: string;
  features?: string[];
  features_ar?: string[];
  status: 'active' | 'inactive';
  display_order?: number;
  created_at: string;
  updated_at: string;
}

export interface AmenityWithArabic {
  id: string;
  name: string;
  name_ar?: string;
  icon?: string;
  category?: string;
  category_ar?: string;
  description?: string;
  description_ar?: string;
  created_at: string;
  updated_at: string;
}

export interface ProjectWithArabic {
  id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  type: string;
  size: string;
  city: string;
  state: string;
  location?: string;
  location_ar?: string;
  status: 'active' | 'inactive';
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface PropertyWithArabic {
  id: string;
  title: string;
  title_ar?: string;
  address: string;
  address_ar?: string;
  city: string;
  city_ar?: string;
  state: string;
  zip_code: string;
  price?: number;
  type: 'residential' | 'commercial';
  category: string;
  category_ar?: string;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  year_built?: number;
  description: string;
  description_ar?: string;
  features?: string[];
  features_ar?: string[];
  images?: string[];
  featured: boolean;
  status: 'available' | 'pending' | 'sold';
  created_at: string;
  updated_at: string;
}
