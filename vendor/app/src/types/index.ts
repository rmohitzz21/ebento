// Vendor Dashboard Types

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  businessName: string;
  phone: string;
}

export type Service = {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: 'active' | 'inactive';
  createdAt: string;
  bookingsCount: number;
}

export type Booking = {
  id: string;
  clientName: string;
  clientEmail: string;
  clientAvatar: string;
  eventDate: string;
  serviceId: string;
  serviceName: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  amount: number;
  createdAt: string;
  notes?: string;
}

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export type Conversation = {
  id: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
}

export type Transaction = {
  id: string;
  date: string;
  serviceName: string;
  amount: number;
  type: 'earning' | 'withdrawal';
  status: 'completed' | 'pending' | 'failed';
  bookingId?: string;
}

export type Withdrawal = {
  id: string;
  date: string;
  amount: number;
  method: string;
  status: 'completed' | 'pending' | 'processing';
  note?: string;
}

export type Review = {
  id: string;
  clientName: string;
  clientAvatar: string;
  rating: number;
  comment: string;
  date: string;
  serviceName: string;
  reply?: string;
}

export type CalendarEvent = {
  id: string;
  date: string;
  title: string;
  clientName: string;
  serviceName: string;
  time: string;
  status: 'confirmed' | 'pending';
}

export interface EarningsSummary {
  totalEarnings: number;
  thisMonth: number;
  pendingPayout: number;
  nextPayoutDate: string;
}

export type DashboardStats = {
  totalBookings: number;
  pendingRequests: number;
  totalEarnings: number;
  monthlyRevenue: number;
  bookingChange: number;
  earningsChange: number;
}

export type RevenueData = {
  month: string;
  revenue: number;
  bookings: number;
}

export type Notification = {
  id: string;
  type: 'booking' | 'message' | 'review' | 'payment';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}
