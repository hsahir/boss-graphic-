import { Briefcase, PenTool, Instagram, Image, ShoppingBag, Layers, Instagram as InstagramIcon, Linkedin, Github, Mail } from 'lucide-react';
import { Project, Service, SocialLink } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Modern Brand Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1626785774625-5d7c12a28a9b?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    title: 'Social Media Campaign',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1619981252959-3aec0d69d0c8?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    title: 'Thumbnail Series',
    category: 'YouTube',
    image: 'https://images.unsplash.com/photo-1558657063-915c8e93b7e9?w=800&auto=format&fit=crop&q=60'
  }
];

export const PORTFOLIO_ITEMS: Project[] = [
  {
    id: 1,
    title: 'Neon Logo Design',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1626785774625-5d7c12a28a9b?w=800'
  },
  {
    id: 2,
    title: 'Fitness Instagram Posts',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1619981252959-3aec0d69d0c8?w=800'
  },
  {
    id: 3,
    title: 'Tech Startup Branding',
    category: 'Identity',
    image: 'https://images.unsplash.com/photo-1558657063-915c8e93b7e9?w=800'
  },
  {
    id: 4,
    title: 'E-commerce Product Ads',
    category: 'Advertising',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800'
  },
  {
    id: 5,
    title: 'Music Album Art',
    category: 'Creative Art',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=800'
  },
  {
    id: 6,
    title: 'Minimalist Poster Series',
    category: 'Print Design',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800'
  },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Branding Kit',
    description: 'Logo + Color Palette + Typography + Brand Guidelines',
    price: 'Starting ₹15,000',
    icon: Briefcase
  },
  {
    id: 2,
    title: 'Logo Design',
    description: 'Unique & Modern Logo Concepts',
    price: 'Starting ₹5,000',
    icon: PenTool
  },
  {
    id: 3,
    title: 'Social Media Posts',
    description: '30 Posts / Month',
    price: 'Starting ₹12,000',
    icon: Instagram
  },
  {
    id: 4,
    title: 'Thumbnail Design',
    description: 'YouTube & Social Thumbnails',
    price: 'Starting ₹800/poster',
    icon: Image
  },
  {
    id: 5,
    title: 'Product Ads',
    description: 'E-commerce & Facebook/Instagram Ads',
    price: 'Starting ₹2,000/ad',
    icon: ShoppingBag
  },
  {
    id: 6,
    title: 'Custom Packages',
    description: 'Tailored solutions for your brand',
    price: 'Let’s Talk',
    icon: Layers
  }
];

export const SKILLS = [
  'Photoshop', 'Illustrator', 'Figma', 'Canva Pro', 'Visual Identity', 'Branding', 'Typography', 'Social Media Strategy'
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'Instagram', url: '#', icon: InstagramIcon },
  { platform: 'LinkedIn', url: '#', icon: Linkedin },
  { platform: 'Behance', url: '#', icon: Layers }, // Using Layers as generic portfolio icon
  { platform: 'Email', url: 'mailto:hello@boss.design', icon: Mail },
];
