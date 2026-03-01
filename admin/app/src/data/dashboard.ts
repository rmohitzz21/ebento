import type { DashboardStats, ChartData, PieChartData } from '@/types';
import { vendors } from './vendors';
import { users } from './users';
import { bookings } from './bookings';
import { getTotalCommission, getTotalRevenue } from './transactions';
import { getPendingWithdrawals } from './withdrawRequests';

export const dashboardStats: DashboardStats = {
  totalVendors: vendors.length,
  activeVendors: vendors.filter(v => v.status === 'approved').length,
  totalUsers: users.length,
  totalBookings: bookings.length,
  totalRevenue: getTotalRevenue(),
  platformCommission: getTotalCommission(),
  trends: {
    vendors: 12,
    activeVendors: 8,
    users: 24,
    bookings: 18,
    revenue: 32,
    commission: 28,
  },
};

export const monthlyRevenueData: ChartData[] = [
  { name: 'Jan', value: 42000 },
  { name: 'Feb', value: 38000 },
  { name: 'Mar', value: 55000 },
  { name: 'Apr', value: 48000 },
  { name: 'May', value: 62000 },
  { name: 'Jun', value: 71000 },
];

export const bookingTrendsData: ChartData[] = [
  { name: 'Jan', value: 450 },
  { name: 'Feb', value: 520 },
  { name: 'Mar', value: 480 },
  { name: 'Apr', value: 600 },
  { name: 'May', value: 720 },
  { name: 'Jun', value: 850 },
];

export const vendorGrowthData: ChartData[] = [
  { name: 'Jan', value: 180 },
  { name: 'Feb', value: 220 },
  { name: 'Mar', value: 280 },
  { name: 'Apr', value: 350 },
  { name: 'May', value: 420 },
  { name: 'Jun', value: 520 },
];

export const revenueBreakdownData: PieChartData[] = [
  { name: 'Wedding Planning', value: 35, color: '#8B5CF6' },
  { name: 'Photography', value: 25, color: '#3B82F6' },
  { name: 'Catering', value: 20, color: '#10B981' },
  { name: 'Venue', value: 15, color: '#F59E0B' },
  { name: 'Others', value: 5, color: '#64748B' },
];

export const commissionBreakdownData: PieChartData[] = [
  { name: 'Booking Commission', value: 75, color: '#8B5CF6' },
  { name: 'Featured Listings', value: 15, color: '#3B82F6' },
  { name: 'Premium Services', value: 10, color: '#10B981' },
];

export const pendingWithdrawalsCount = getPendingWithdrawals().length;

export const pendingWithdrawalsTotal = getPendingWithdrawals().reduce(
  (sum, w) => sum + w.finalPayable,
  0
);
