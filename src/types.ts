export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts';
  image: string;
  tags: string[];
  pairing: string;
  chefNote?: string;
  nutrition?: {
    calories: number;
    allergens: string[];
  };
}

export interface WineItem {
  id: string;
  name: string;
  vintage: string;
  region: string;
  description: string;
  price: number;
  type: 'red' | 'white' | 'sparkling' | 'champagne';
  rating: string;
  pairingNotes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  price: number;
  image: string;
  capacity: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'dishes' | 'ambiance' | 'cellar' | 'kitchen';
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}

export interface ReservationDetails {
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'salon' | 'garden' | 'chef-table' | 'cellar';
  dietaryRequests: string;
  specialOccasion: string;
}
