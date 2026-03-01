import type { Transaction } from '@/types';

export const transactions: Transaction[] = [
  {
    id: 'txn1',
    type: 'booking',
    amount: 8500,
    description: 'Booking #BK-2024-001 - Full Wedding Planning',
    date: '2024-06-01',
    status: 'completed',
    relatedId: 'BK-2024-001',
  },
  {
    id: 'txn2',
    type: 'commission',
    amount: 1275,
    description: 'Platform commission - Booking #BK-2024-001',
    date: '2024-06-01',
    status: 'completed',
    relatedId: 'BK-2024-001',
  },
  {
    id: 'txn3',
    type: 'booking',
    amount: 800,
    description: 'Booking #BK-2024-002 - DJ Package',
    date: '2024-05-15',
    status: 'completed',
    relatedId: 'BK-2024-002',
  },
  {
    id: 'txn4',
    type: 'commission',
    amount: 120,
    description: 'Platform commission - Booking #BK-2024-002',
    date: '2024-05-15',
    status: 'completed',
    relatedId: 'BK-2024-002',
  },
  {
    id: 'txn5',
    type: 'withdrawal',
    amount: -5000,
    description: 'Vendor payout - Sarah Johnson',
    date: '2024-06-10',
    status: 'completed',
    relatedId: 'v1',
  },
  {
    id: 'txn6',
    type: 'booking',
    amount: 3200,
    description: 'Booking #BK-2024-004 - Wedding Photography',
    date: '2024-06-05',
    status: 'completed',
    relatedId: 'BK-2024-004',
  },
  {
    id: 'txn7',
    type: 'commission',
    amount: 480,
    description: 'Platform commission - Booking #BK-2024-004',
    date: '2024-06-05',
    status: 'completed',
    relatedId: 'BK-2024-004',
  },
  {
    id: 'txn8',
    type: 'refund',
    amount: -450,
    description: 'Refund - Booking #BK-2024-012',
    date: '2024-06-08',
    status: 'completed',
    relatedId: 'BK-2024-012',
  },
  {
    id: 'txn9',
    type: 'booking',
    amount: 2500,
    description: 'Booking #BK-2024-007 - Wedding Dress Rental',
    date: '2024-06-08',
    status: 'completed',
    relatedId: 'BK-2024-007',
  },
  {
    id: 'txn10',
    type: 'commission',
    amount: 375,
    description: 'Platform commission - Booking #BK-2024-007',
    date: '2024-06-08',
    status: 'completed',
    relatedId: 'BK-2024-007',
  },
  {
    id: 'txn11',
    type: 'withdrawal',
    amount: -2500,
    description: 'Vendor payout - David Kim',
    date: '2024-06-09',
    status: 'completed',
    relatedId: 'v4',
  },
  {
    id: 'txn12',
    type: 'booking',
    amount: 650,
    description: 'Booking #BK-2024-005 - Wedding Cake',
    date: '2024-05-20',
    status: 'completed',
    relatedId: 'BK-2024-005',
  },
];

export const getTransactionsByType = (type: Transaction['type']): Transaction[] => {
  return transactions.filter(t => t.type === type);
};

export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};

export const getTotalRevenue = (): number => {
  return transactions
    .filter(t => t.type === 'booking')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getTotalCommission = (): number => {
  return transactions
    .filter(t => t.type === 'commission')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getTotalPayouts = (): number => {
  return Math.abs(transactions
    .filter(t => t.type === 'withdrawal')
    .reduce((sum, t) => sum + t.amount, 0));
};
