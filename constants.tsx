import { Service, Testimonial, GalleryItem, Offer, NavLink } from './types';
import { Scissors, Sparkles, Gem, Eye, Crown, Palette } from 'lucide-react';

export const COMPANY_INFO = {
  name: "Queen Hair Beauty Center",
  address: "153 Al-Jusour Al-Ashrah St, Umm Nuwarah, Opposite Civil Defense, Al-Nasr, Amman, Jordan",
  phone: "+962 7 8084 2899",
  manager: "Haneen Sabah (Umm Sanad)",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3385.0!2d35.9!3d31.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDU3JzE1LjYiTiAzNcKwNTYnMzQuOCJF!5e0!3m2!1sen!2sjo!4v1620000000000!5m2!1sen!2sjo", // Mock coordinate approximation for demo
  social: {
    instagram: "#",
    facebook: "#",
    tiktok: "#"
  }
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Bridal', path: '/bridal' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Offers', path: '/offers' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'h1',
    category: 'Hair',
    title: 'Royal Blowout & Style',
    description: 'Volumizing wash, deep condition, and our signature long-lasting blowout.',
    priceStart: '15 JOD',
    image: 'https://picsum.photos/id/338/600/800'
  },
  {
    id: 'h2',
    category: 'Hair',
    title: 'Keratin Treatment',
    description: 'Smooth, frizz-free hair for months using top-tier restorative proteins.',
    priceStart: '80 JOD',
    image: 'https://picsum.photos/id/646/600/800'
  },
  {
    id: 'm1',
    category: 'Makeup',
    title: 'Evening Glam',
    description: 'Full face contouring, lash application, and high-definition finish.',
    priceStart: '35 JOD',
    image: 'https://picsum.photos/id/342/600/800'
  },
  {
    id: 'b1',
    category: 'Bridal',
    title: 'The Queen Bridal Package',
    description: 'Consultation, trial, premium hair & makeup, skin prep, and dressing assistance.',
    priceStart: '250 JOD',
    image: 'https://picsum.photos/id/832/600/800'
  },
  {
    id: 'n1',
    category: 'Nails',
    title: 'Gel Polish Manicure',
    description: 'Cuticle care, shaping, and durable gel color of your choice.',
    priceStart: '15 JOD',
    image: 'https://picsum.photos/id/446/600/800'
  },
  {
    id: 's1',
    category: 'Skin',
    title: 'HydraFacial Glow',
    description: 'Deep cleansing, exfoliation, and hydration for instant radiance.',
    priceStart: '45 JOD',
    image: 'https://picsum.photos/id/129/600/800'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 1,
    title: "Bridal Early Bird",
    description: "Book your wedding package 3 months in advance and get a free luxury facial.",
    price: "Free Facial",
    isHot: true,
    expiry: "Limited Time"
  },
  {
    id: 2,
    title: "Tuesday Treat",
    description: "20% off all hair coloring services every Tuesday.",
    price: "20% OFF",
    originalPrice: "",
    isHot: false
  },
  {
    id: 3,
    title: "Full Glam Combo",
    description: "Evening Makeup + Hair Styling + Classic Manicure.",
    price: "55 JOD",
    originalPrice: "70 JOD",
    isHot: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah A.",
    role: "Bride",
    comment: "I felt like an absolute queen on my wedding day. Haneen and her team are magicians!",
    rating: 5
  },
  {
    id: 2,
    name: "Rania K.",
    role: "Regular Client",
    comment: "The best atmosphere in Amman. It's so clean, luxurious, and they truly listen to what you want.",
    rating: 5
  },
  {
    id: 3,
    name: "Leen M.",
    role: "Customer",
    comment: "My hair has never looked this healthy. The Keratin treatment changed my life.",
    rating: 5
  }
];

export const CATEGORY_ICONS = {
  Hair: Scissors,
  Makeup: Palette,
  Bridal: Crown,
  Nails: Gem,
  Lashes: Eye,
  Skin: Sparkles
};
