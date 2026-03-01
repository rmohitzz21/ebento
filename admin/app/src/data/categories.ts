import type { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'cat1',
    name: 'Wedding Planning',
    icon: 'CalendarHeart',
    description: 'Full-service wedding planning and coordination',
    serviceCount: 45,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat2',
    name: 'Photography',
    icon: 'Camera',
    description: 'Professional event photography services',
    serviceCount: 78,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat3',
    name: 'Catering',
    icon: 'UtensilsCrossed',
    description: 'Food and beverage catering for all events',
    serviceCount: 62,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat4',
    name: 'DJ & Entertainment',
    icon: 'Music',
    description: 'Music, DJs, and live entertainment',
    serviceCount: 34,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat5',
    name: 'Venue',
    icon: 'Building2',
    description: 'Event venues and spaces for rent',
    serviceCount: 28,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat6',
    name: 'Florist',
    icon: 'Flower2',
    description: 'Floral arrangements and bouquets',
    serviceCount: 41,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat7',
    name: 'Decorations',
    icon: 'Sparkles',
    description: 'Event decoration and styling',
    serviceCount: 29,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat8',
    name: 'Transportation',
    icon: 'Car',
    description: 'Luxury transportation and limo services',
    serviceCount: 15,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat9',
    name: 'Cakes & Desserts',
    icon: 'Cake',
    description: 'Custom cakes and dessert tables',
    serviceCount: 22,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat10',
    name: 'Bridal Wear',
    icon: 'Shirt',
    description: 'Wedding dresses and formal attire',
    serviceCount: 18,
    status: 'active',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat11',
    name: 'AV Equipment',
    icon: 'Speaker',
    description: 'Audio-visual equipment rental',
    serviceCount: 12,
    status: 'inactive',
    createdAt: '2023-01-01',
  },
  {
    id: 'cat12',
    name: 'Equipment Rental',
    icon: 'Package',
    description: 'Tables, chairs, and event equipment',
    serviceCount: 8,
    status: 'active',
    createdAt: '2023-01-01',
  },
];

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(c => c.id === id);
};

export const getActiveCategories = (): Category[] => {
  return categories.filter(c => c.status === 'active');
};
