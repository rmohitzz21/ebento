// Common Types
export interface PaginationConfig {
  page: number;
  limit: number;
  total: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  timestamp: string;
  read: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'super_admin' | 'admin';
}

// Vendor Types
export interface Vendor {
  id: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  category: string;
  status: 'pending' | 'approved' | 'suspended';
  totalEarnings: number;
  joinDate: string;
  avatar?: string;
  address?: string;
  description?: string;
  documents?: Document[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  totalBookings: number;
  status: 'active' | 'suspended';
  joinDate: string;
  phone?: string;
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  userName: string;
  vendorId: string;
  vendorName: string;
  serviceName: string;
  eventDate: string;
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  bookingStatus: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  totalAmount: number;
  createdAt: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  serviceCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

// Transaction Types
export interface Transaction {
  id: string;
  type: 'booking' | 'withdrawal' | 'refund' | 'commission';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  relatedId?: string;
}

// Withdraw Request Types
export interface WithdrawRequest {
  id: string;
  vendorId: string;
  vendorName: string;
  requestedAmount: number;
  commissionDeducted: number;
  finalPayable: number;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  paymentMethod?: string;
  accountDetails?: string;
}

// Review Types
export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  vendorId: string;
  vendorName: string;
  rating: number;
  comment: string;
  date: string;
  isFlagged: boolean;
}

// Report Types
export interface Report {
  id: string;
  type: 'vendor' | 'user' | 'booking';
  reportedId: string;
  reportedName: string;
  reporterId: string;
  reporterName: string;
  reason: string;
  description: string;
  date: string;
  status: 'open' | 'resolved' | 'dismissed';
}

// Dashboard Types
export interface DashboardStats {
  totalVendors: number;
  activeVendors: number;
  totalUsers: number;
  totalBookings: number;
  totalRevenue: number;
  platformCommission: number;
  trends: {
    vendors: number;
    activeVendors: number;
    users: number;
    bookings: number;
    revenue: number;
    commission: number;
  };
}

export interface ChartData {
  name: string;
  value: number;
}

export interface PieChartData {
  name: string;
  value: number;
  color?: string;
}
