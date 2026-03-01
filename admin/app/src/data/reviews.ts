import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    id: 'rev1',
    reviewerId: 'u1',
    reviewerName: 'Alexandra Smith',
    vendorId: 'v1',
    vendorName: 'Sarah Johnson',
    rating: 5,
    comment: 'Absolutely amazing service! Sarah made our wedding day perfect. Highly recommend!',
    date: '2024-06-05',
    isFlagged: false,
  },
  {
    id: 'rev2',
    reviewerId: 'u2',
    reviewerName: 'Brandon Lee',
    vendorId: 'v2',
    vendorName: 'Michael Chen',
    rating: 5,
    comment: 'Great DJ, kept the party going all night. Professional and punctual.',
    date: '2024-05-25',
    isFlagged: false,
  },
  {
    id: 'rev3',
    reviewerId: 'u5',
    reviewerName: 'Emma Garcia',
    vendorId: 'v4',
    vendorName: 'David Kim',
    rating: 4,
    comment: 'Beautiful photos, captured all the special moments. Would book again.',
    date: '2024-06-08',
    isFlagged: false,
  },
  {
    id: 'rev4',
    reviewerId: 'u6',
    reviewerName: 'Frank Miller',
    vendorId: 'v9',
    vendorName: 'Jennifer Lee',
    rating: 5,
    comment: 'The cake was stunning and delicious! Everyone loved it.',
    date: '2024-05-28',
    isFlagged: false,
  },
  {
    id: 'rev5',
    reviewerId: 'u8',
    reviewerName: 'Henry Clark',
    vendorId: 'v10',
    vendorName: 'Christopher Brown',
    rating: 2,
    comment: 'Equipment arrived late and some items were damaged. Very disappointed.',
    date: '2024-06-01',
    isFlagged: true,
  },
  {
    id: 'rev6',
    reviewerId: 'u9',
    reviewerName: 'Isabella Rossi',
    vendorId: 'v11',
    vendorName: 'Michelle Davis',
    rating: 5,
    comment: 'Found my dream dress! Michelle was so helpful and patient.',
    date: '2024-06-10',
    isFlagged: false,
  },
  {
    id: 'rev7',
    reviewerId: 'u3',
    reviewerName: 'Catherine Wong',
    vendorId: 'v6',
    vendorName: 'James Wilson',
    rating: 4,
    comment: 'Beautiful venue, great staff. Only issue was parking.',
    date: '2024-06-03',
    isFlagged: false,
  },
  {
    id: 'rev8',
    reviewerId: 'u7',
    reviewerName: 'Grace Park',
    vendorId: 'v1',
    vendorName: 'Sarah Johnson',
    rating: 5,
    comment: 'Sarah is a true professional. Our event went smoothly thanks to her.',
    date: '2024-06-12',
    isFlagged: false,
  },
  {
    id: 'rev9',
    reviewerId: 'u11',
    reviewerName: 'Kelly Adams',
    vendorId: 'v2',
    vendorName: 'Michael Chen',
    rating: 3,
    comment: 'Music was good but took too many breaks. Expected more for the price.',
    date: '2024-06-15',
    isFlagged: false,
  },
  {
    id: 'rev10',
    reviewerId: 'u4',
    reviewerName: 'Derek Johnson',
    vendorId: 'v5',
    vendorName: 'Amanda Foster',
    rating: 1,
    comment: 'Terrible experience. Food was cold and service was rude. Do not recommend!',
    date: '2024-05-20',
    isFlagged: true,
  },
];

export const getReviewsByVendor = (vendorId: string): Review[] => {
  return reviews.filter(r => r.vendorId === vendorId);
};

export const getFlaggedReviews = (): Review[] => {
  return reviews.filter(r => r.isFlagged);
};

export const getAverageRating = (vendorId: string): number => {
  const vendorReviews = getReviewsByVendor(vendorId);
  if (vendorReviews.length === 0) return 0;
  return vendorReviews.reduce((sum, r) => sum + r.rating, 0) / vendorReviews.length;
};

export const getRecentReviews = (limit: number = 5): Review[] => {
  return [...reviews]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};
