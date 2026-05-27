export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  author: {
    name: string;
    role: string;
    location: string;
    age: number;
  };
  contact: {
    whatsapp: string;
    whatsappFormatted: string;
    instagram: string;
    email: string;
  };
}

export type ServiceIcon = 'landing' | 'company' | 'shop' | 'webapp';

export interface Service {
  id: string;
  num: string;
  title: string;
  description: string;
  features: readonly string[];
  icon: ServiceIcon;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initial: string;
  rating: number;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;
  tags: readonly string[];
  status: 'live' | 'wip';
  symbol: string;
  href: string;
  /** Hex color for the thumbnail mesh accent. */
  hue: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface NavItem {
  id: string;
  label: string;
}
