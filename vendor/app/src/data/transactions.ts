import type { Transaction, Withdrawal, EarningsSummary, RevenueData } from '@/types';

export const earningsSummary: EarningsSummary = {
  totalEarnings: 48200,
  thisMonth: 8420,
  pendingPayout: 1200,
  nextPayoutDate: '2024-10-05'
};

export const revenueData: RevenueData[] = [
  { month: 'May', revenue: 6200, bookings: 8 },
  { month: 'Jun', revenue: 7800, bookings: 11 },
  { month: 'Jul', revenue: 9100, bookings: 13 },
  { month: 'Aug', revenue: 8500, bookings: 12 },
  { month: 'Sep', revenue: 7200, bookings: 10 },
  { month: 'Oct', revenue: 8420, bookings: 11 }
];

export const transactions: Transaction[] = [
  {
    id: 'TXN-4521',
    date: '2024-10-03',
    serviceName: 'Garden Venue Package',
    amount: 2400,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1024'
  },
  {
    id: 'TXN-4520',
    date: '2024-09-28',
    serviceName: 'Photo + Video Bundle',
    amount: 1600,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1015'
  },
  {
    id: 'TXN-4519',
    date: '2024-09-25',
    serviceName: 'Wedding Cake (3-tier)',
    amount: 550,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1018'
  },
  {
    id: 'TXN-4518',
    date: '2024-09-20',
    serviceName: 'Floral Centerpieces',
    amount: 420,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1020'
  },
  {
    id: 'TXN-4517',
    date: '2024-09-15',
    serviceName: 'Live Band (4-piece)',
    amount: 1200,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1017'
  },
  {
    id: 'TXN-4516',
    date: '2024-09-10',
    serviceName: 'Cocktail Catering (50ppl)',
    amount: 890,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1016'
  },
  {
    id: 'TXN-4515',
    date: '2024-09-05',
    serviceName: 'Luxury Limo (4hrs)',
    amount: 680,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1014'
  },
  {
    id: 'TXN-4514',
    date: '2024-09-01',
    serviceName: 'Withdrawal to Bank',
    amount: -3500,
    type: 'withdrawal',
    status: 'completed'
  },
  {
    id: 'TXN-4513',
    date: '2024-08-28',
    serviceName: 'DJ + Lighting Set',
    amount: 750,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1013'
  },
  {
    id: 'TXN-4512',
    date: '2024-08-25',
    serviceName: 'Garden Venue Package',
    amount: 2400,
    type: 'earning',
    status: 'completed',
    bookingId: 'BK-1012'
  }
];

export const withdrawals: Withdrawal[] = [
  {
    id: 'WDR-128',
    date: '2024-09-01',
    amount: 3500,
    method: 'Bank Transfer (****4521)',
    status: 'completed',
    note: 'Monthly payout'
  },
  {
    id: 'WDR-127',
    date: '2024-08-05',
    amount: 4200,
    method: 'Bank Transfer (****4521)',
    status: 'completed'
  },
  {
    id: 'WDR-126',
    date: '2024-07-03',
    amount: 3800,
    method: 'Bank Transfer (****4521)',
    status: 'completed',
    note: 'Quarterly bonus'
  },
  {
    id: 'WDR-125',
    date: '2024-06-01',
    amount: 2900,
    method: 'Bank Transfer (****4521)',
    status: 'completed'
  },
  {
    id: 'WDR-124',
    date: '2024-05-05',
    amount: 3100,
    method: 'Bank Transfer (****4521)',
    status: 'completed'
  }
];
