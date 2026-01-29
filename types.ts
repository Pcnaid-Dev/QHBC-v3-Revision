import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  category: 'Hair' | 'Makeup' | 'Bridal' | 'Nails' | 'Skin' | 'Lashes';
  title: string;
  description: string;
  priceStart: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

export interface GalleryItem {
  id: number;
  category: string;
  imageBefore?: string;
  imageAfter: string; // Used as main image if no before/after
  title: string;
}

export interface Offer {
  id: number;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  expiry?: string;
  isHot?: boolean;
}

export interface NavLink {
  name: string;
  path: string;
}
