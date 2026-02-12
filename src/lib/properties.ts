export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  type: 'residential' | 'commercial';
  category: string;
  bedrooms?: number;
  bathrooms?: number;
  sqft: number;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  featured: boolean;
  status: 'available' | 'pending' | 'sold';
  yearBuilt: number;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'The Pinnacle Penthouse',
    address: '432 Park Avenue',
    city: 'New York',
    state: 'NY',
    zipCode: '10022',
    price: 8500000,
    type: 'residential',
    category: 'Penthouse',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4200,
    description: 'An extraordinary penthouse offering breathtaking 360-degree views of Manhattan. This residence features floor-to-ceiling windows, premium finishes throughout, and access to world-class amenities.',
    features: ['Floor-to-ceiling windows', 'Private elevator', 'Chef\'s kitchen', 'Wine cellar', 'Smart home system'],
    amenities: ['24/7 Concierge', 'Fitness Center', 'Spa', 'Private Dining', 'Rooftop Terrace'],
    images: ['/properties/penthouse-1.jpg'],
    featured: true,
    status: 'available',
    yearBuilt: 2020,
  },
  {
    id: '2',
    title: 'Brooklyn Heights Townhouse',
    address: '156 Montague Street',
    city: 'Brooklyn',
    state: 'NY',
    zipCode: '11201',
    price: 4200000,
    type: 'residential',
    category: 'Townhouse',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3800,
    description: 'A meticulously restored 19th-century townhouse in the heart of Brooklyn Heights. Original details blend seamlessly with modern luxuries across four levels of elegant living space.',
    features: ['Original hardwood floors', 'Private garden', 'Marble fireplaces', 'Gourmet kitchen', 'Roof deck'],
    amenities: ['Private Garden', 'Wine Cellar', 'Home Office', 'Laundry Room'],
    images: ['/properties/townhouse-1.jpg'],
    featured: true,
    status: 'available',
    yearBuilt: 1890,
  },
  {
    id: '3',
    title: 'SoHo Luxury Loft',
    address: '568 Broadway',
    city: 'New York',
    state: 'NY',
    zipCode: '10012',
    price: 3800000,
    type: 'residential',
    category: 'Loft',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 2400,
    description: 'An exceptional cast-iron loft in the heart of SoHo featuring 14-foot ceilings, oversized windows, and a perfect blend of historic character and contemporary design.',
    features: ['14-foot ceilings', 'Cast-iron columns', 'Chef\'s kitchen', 'Custom closets', 'Central air'],
    amenities: ['Doorman', 'Gym', 'Storage', 'Bike Room'],
    images: ['/properties/loft-1.jpg'],
    featured: false,
    status: 'available',
    yearBuilt: 1905,
  },
  {
    id: '4',
    title: 'Hudson Yards Office Suite',
    address: '30 Hudson Yards',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    price: 12000000,
    type: 'commercial',
    category: 'Office',
    sqft: 15000,
    description: 'Premium office space in Manhattan\'s most innovative commercial development. State-of-the-art infrastructure and unparalleled views make this the ideal headquarters for forward-thinking companies.',
    features: ['Column-free floor plates', 'Smart building technology', 'Private terraces', 'LEED Platinum certified'],
    amenities: ['Conference Center', 'Executive Dining', 'Fitness Center', 'Underground Parking'],
    images: ['/properties/office-1.jpg'],
    featured: true,
    status: 'available',
    yearBuilt: 2019,
  },
  {
    id: '5',
    title: 'Tribeca Retail Flagship',
    address: '145 Franklin Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10013',
    price: 8500000,
    type: 'commercial',
    category: 'Retail',
    sqft: 8000,
    description: 'Prime retail location in Tribeca with exceptional foot traffic and visibility. Features include soaring ceilings, landmark cast-iron facade, and flexible layout perfect for luxury retail.',
    features: ['Corner location', 'High ceilings', 'Basement storage', 'HVAC included', 'ADA compliant'],
    amenities: ['Loading Dock', 'Security System', 'Flexible Layout'],
    images: ['/properties/retail-1.jpg'],
    featured: false,
    status: 'available',
    yearBuilt: 1885,
  },
  {
    id: '6',
    title: 'Upper West Side Classic Six',
    address: '211 Central Park West',
    city: 'New York',
    state: 'NY',
    zipCode: '10024',
    price: 5900000,
    type: 'residential',
    category: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2800,
    description: 'An exquisite Classic Six in one of the Upper West Side\'s most prestigious pre-war cooperatives. Central Park views, gracious proportions, and timeless elegance define this exceptional residence.',
    features: ['Central Park views', 'Original moldings', 'Formal dining room', 'Home office', 'Walk-in closets'],
    amenities: ['Doorman', 'Concierge', 'Gym', 'Playroom', 'Garden'],
    images: ['/properties/classic-1.jpg'],
    featured: true,
    status: 'available',
    yearBuilt: 1929,
  },
  {
    id: '7',
    title: 'Chelsea Gallery Space',
    address: '525 West 22nd Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10011',
    price: 4500000,
    type: 'commercial',
    category: 'Gallery',
    sqft: 5500,
    description: 'Turn-key gallery space in the heart of Chelsea\'s art district. Features include museum-quality lighting, climate control, and the perfect proportions for exhibitions of any scale.',
    features: ['Museum lighting', 'Climate control', '16-foot ceilings', 'Street frontage', 'Private office'],
    amenities: ['Loading Area', 'Storage', 'Security', 'HVAC'],
    images: ['/properties/gallery-1.jpg'],
    featured: false,
    status: 'pending',
    yearBuilt: 1998,
  },
  {
    id: '8',
    title: 'Greenwich Village Duplex',
    address: '78 Washington Place',
    city: 'New York',
    state: 'NY',
    zipCode: '10011',
    price: 3200000,
    type: 'residential',
    category: 'Duplex',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    description: 'A charming duplex in a prime Greenwich Village location. This sun-filled residence offers the perfect combination of character, space, and neighborhood authenticity.',
    features: ['Private entrance', 'Exposed brick', 'Wood-burning fireplace', 'Renovated kitchen', 'Garden access'],
    amenities: ['Shared Garden', 'Laundry', 'Storage', 'Bike Storage'],
    images: ['/properties/duplex-1.jpg'],
    featured: false,
    status: 'available',
    yearBuilt: 1920,
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function filterProperties(filters: {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  search?: string;
}): Property[] {
  return properties.filter((property) => {
    if (filters.type && filters.type !== 'all' && property.type !== filters.type) {
      return false;
    }
    if (filters.minPrice && property.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice && property.price > filters.maxPrice) {
      return false;
    }
    if (filters.bedrooms && property.bedrooms && property.bedrooms < filters.bedrooms) {
      return false;
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        property.title.toLowerCase().includes(searchLower) ||
        property.address.toLowerCase().includes(searchLower) ||
        property.city.toLowerCase().includes(searchLower) ||
        property.description.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
}
