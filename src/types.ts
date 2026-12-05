export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
  experience: string;
}

export interface InspectionTime {
  date: string;       // e.g., "Saturday, June 17"
  time: string;       // e.g., "11:00 AM - 11:45 AM"
  timestamp: number;  // For precise chronological sorting
}

export interface Listing {
  id: string;
  title: string;
  tagline: string;
  price: number;
  priceFormatted: string;
  address: string;
  suburb: string;
  type: 'Estate' | 'Apartment' | 'Penthouse' | 'Villa' | 'Residence';
  beds: number;
  baths: number;
  cars: number;
  sqm: number;
  description: string;
  featured: boolean;
  images: string[];
  agent: Agent;
  inspections: InspectionTime[];
  highlights: string[];
}

export interface AppraisalRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyType: string;
  beds: number;
  priceExpectation?: string;
  notes?: string;
  status: 'Pending' | 'Contacted' | 'Completed';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  property: string;
  rating: number;
}
