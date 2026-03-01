import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'svc-001',
    title: 'Garden Venue Package',
    category: 'Venue',
    description: 'Beautiful outdoor garden venue perfect for weddings and corporate events. Includes seating for up to 150 guests, basic lighting, and sound system.',
    price: 2400,
    location: 'Downtown Garden District',
    images: ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'],
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    bookingsCount: 12
  },
  {
    id: 'svc-002',
    title: 'Cocktail Catering (50ppl)',
    category: 'Catering',
    description: 'Premium cocktail catering service with professional bartenders, premium spirits, and custom cocktail menu. Perfect for receptions and parties.',
    price: 890,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1555244162-803794f407d7?w=800&q=80'],
    status: 'active',
    createdAt: '2024-01-20T14:30:00Z',
    bookingsCount: 8
  },
  {
    id: 'svc-003',
    title: 'Photo + Video Bundle',
    category: 'Photography',
    description: 'Complete photo and video coverage of your event. Includes 8 hours of coverage, edited photos, highlight video, and raw footage.',
    price: 1600,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80'],
    status: 'active',
    createdAt: '2024-02-01T09:00:00Z',
    bookingsCount: 15
  },
  {
    id: 'svc-004',
    title: 'DJ + Lighting Set',
    category: 'Entertainment',
    description: 'Professional DJ service with state-of-the-art sound system and dynamic lighting. Includes consultation, custom playlist, and MC services.',
    price: 750,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&q=80'],
    status: 'inactive',
    createdAt: '2024-02-10T16:00:00Z',
    bookingsCount: 5
  },
  {
    id: 'svc-005',
    title: 'Floral Centerpieces',
    category: 'Decor',
    description: 'Elegant floral centerpieces designed to match your event theme. Includes consultation, design, setup, and breakdown.',
    price: 420,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80'],
    status: 'active',
    createdAt: '2024-02-15T11:00:00Z',
    bookingsCount: 20
  },
  {
    id: 'svc-006',
    title: 'Luxury Limo (4hrs)',
    category: 'Transport',
    description: 'Luxury limousine service for up to 8 passengers. Includes professional chauffeur, complimentary beverages, and red carpet service.',
    price: 680,
    location: 'Citywide',
    images: ['https://images.unsplash.com/photo-1566008885218-90abf9200ddb?w=800&q=80'],
    status: 'active',
    createdAt: '2024-03-01T13:00:00Z',
    bookingsCount: 7
  },
  {
    id: 'svc-007',
    title: 'Wedding Cake (3-tier)',
    category: 'Catering',
    description: 'Custom 3-tier wedding cake with fondant or buttercream finish. Includes tasting session and custom design consultation.',
    price: 550,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80'],
    status: 'active',
    createdAt: '2024-03-10T10:30:00Z',
    bookingsCount: 9
  },
  {
    id: 'svc-008',
    title: 'Live Band (4-piece)',
    category: 'Entertainment',
    description: 'Professional 4-piece live band covering jazz, pop, and classics. Includes sound equipment and 4 hours of performance.',
    price: 1200,
    location: 'Any Location',
    images: ['https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80'],
    status: 'active',
    createdAt: '2024-03-15T15:00:00Z',
    bookingsCount: 4
  }
];

export const categories = [
  'Venue',
  'Catering',
  'Photography',
  'Entertainment',
  'Decor',
  'Transport',
  'Other'
];
