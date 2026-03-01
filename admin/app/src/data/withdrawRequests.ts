import type { WithdrawRequest } from '@/types';

export const withdrawRequests: WithdrawRequest[] = [
  {
    id: 'wd1',
    vendorId: 'v1',
    vendorName: 'Sarah Johnson',
    requestedAmount: 5000,
    commissionDeducted: 750,
    finalPayable: 4250,
    requestDate: '2024-06-10',
    status: 'pending',
    paymentMethod: 'Bank Transfer',
    accountDetails: '****4567',
  },
  {
    id: 'wd2',
    vendorId: 'v2',
    vendorName: 'Michael Chen',
    requestedAmount: 2500,
    commissionDeducted: 375,
    finalPayable: 2125,
    requestDate: '2024-06-11',
    status: 'pending',
    paymentMethod: 'PayPal',
    accountDetails: 'mike@soundwave.com',
  },
  {
    id: 'wd3',
    vendorId: 'v4',
    vendorName: 'David Kim',
    requestedAmount: 3500,
    commissionDeducted: 525,
    finalPayable: 2975,
    requestDate: '2024-06-09',
    status: 'approved',
    paymentMethod: 'Bank Transfer',
    accountDetails: '****7890',
  },
  {
    id: 'wd4',
    vendorId: 'v6',
    vendorName: 'James Wilson',
    requestedAmount: 8000,
    commissionDeducted: 1200,
    finalPayable: 6800,
    requestDate: '2024-06-08',
    status: 'approved',
    paymentMethod: 'Bank Transfer',
    accountDetails: '****1234',
  },
  {
    id: 'wd5',
    vendorId: 'v7',
    vendorName: 'Lisa Thompson',
    requestedAmount: 1800,
    commissionDeducted: 270,
    finalPayable: 1530,
    requestDate: '2024-06-12',
    status: 'pending',
    paymentMethod: 'PayPal',
    accountDetails: 'lisa@decormagic.com',
  },
  {
    id: 'wd6',
    vendorId: 'v9',
    vendorName: 'Jennifer Lee',
    requestedAmount: 1200,
    commissionDeducted: 180,
    finalPayable: 1020,
    requestDate: '2024-06-11',
    status: 'pending',
    paymentMethod: 'Bank Transfer',
    accountDetails: '****5678',
  },
  {
    id: 'wd7',
    vendorId: 'v10',
    vendorName: 'Christopher Brown',
    requestedAmount: 2800,
    commissionDeducted: 420,
    finalPayable: 2380,
    requestDate: '2024-06-07',
    status: 'rejected',
    paymentMethod: 'PayPal',
    accountDetails: 'chris@lightsound.com',
  },
  {
    id: 'wd8',
    vendorId: 'v11',
    vendorName: 'Michelle Davis',
    requestedAmount: 4200,
    commissionDeducted: 630,
    finalPayable: 3570,
    requestDate: '2024-06-10',
    status: 'pending',
    paymentMethod: 'Bank Transfer',
    accountDetails: '****9012',
  },
];

export const getPendingWithdrawals = (): WithdrawRequest[] => {
  return withdrawRequests.filter(w => w.status === 'pending');
};

export const getWithdrawalsByVendor = (vendorId: string): WithdrawRequest[] => {
  return withdrawRequests.filter(w => w.vendorId === vendorId);
};

export const getTotalPendingAmount = (): number => {
  return getPendingWithdrawals().reduce((sum, w) => sum + w.finalPayable, 0);
};

export const getRecentWithdrawals = (limit: number = 5): WithdrawRequest[] => {
  return [...withdrawRequests]
    .sort((a, b) => new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime())
    .slice(0, limit);
};
