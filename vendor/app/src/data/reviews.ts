import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    id: 'rev-001',
    clientName: 'Maya Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating: 5,
    comment: 'The venue was absolutely stunning and the team was incredibly helpful throughout the entire planning process. Our wedding day was perfect!',
    date: '2024-10-04',
    serviceName: 'Garden Venue Package',
    reply: 'Thank you Maya! It was an honor to be part of your special day. Wishing you both a lifetime of happiness!'
  },
  {
    id: 'rev-002',
    clientName: 'Sam & Alex Johnson',
    clientAvatar: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=200&q=80',
    rating: 5,
    comment: 'The photos and video turned out better than we could have imagined. Every special moment was captured beautifully. Highly recommend!',
    date: '2024-09-25',
    serviceName: 'Photo + Video Bundle'
  },
  {
    id: 'rev-003',
    clientName: 'Emma Wilson',
    clientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    rating: 5,
    comment: 'The floral centerpieces were gorgeous and exactly what I envisioned. The attention to detail was remarkable.',
    date: '2024-09-20',
    serviceName: 'Floral Centerpieces',
    reply: 'So glad you loved them Emma! Your event was beautiful.'
  },
  {
    id: 'rev-004',
    clientName: 'James Thompson',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    rating: 4,
    comment: 'Great DJ - kept the dance floor full all night! Only wish we had booked for an extra hour.',
    date: '2024-09-15',
    serviceName: 'DJ + Lighting Set'
  },
  {
    id: 'rev-005',
    clientName: 'Sarah Martinez',
    clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    rating: 5,
    comment: 'The wedding cake was not only beautiful but absolutely delicious! Our guests are still talking about it.',
    date: '2024-09-10',
    serviceName: 'Wedding Cake (3-tier)'
  },
  {
    id: 'rev-006',
    clientName: 'David Kim',
    clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    rating: 5,
    comment: 'Professional service from start to finish. The limo was immaculate and the chauffeur was punctual and courteous.',
    date: '2024-09-05',
    serviceName: 'Luxury Limo (4hrs)'
  },
  {
    id: 'rev-007',
    clientName: 'Leo Park',
    clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 4,
    comment: 'Cocktails were creative and tasty. The bartenders were friendly and professional. Great addition to our corporate event.',
    date: '2024-08-28',
    serviceName: 'Cocktail Catering (50ppl)',
    reply: 'Thank you Leo! Hope to work with your company again.'
  },
  {
    id: 'rev-008',
    clientName: 'Priya Nair',
    clientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
    comment: 'The live band was phenomenal! They played a great mix of songs and really read the crowd well.',
    date: '2024-08-20',
    serviceName: 'Live Band (4-piece)'
  }
];

export const reviewStats = {
  averageRating: 4.8,
  totalReviews: 128,
  distribution: {
    5: 98,
    4: 22,
    3: 6,
    2: 2,
    1: 0
  }
};
