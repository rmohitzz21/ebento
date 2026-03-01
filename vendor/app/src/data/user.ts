import type { User } from '@/types';

export const currentUser: User = {
  id: 'vendor-001',
  name: 'Ava Reynolds',
  email: 'ava@planandpetal.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  role: 'Vendor',
  businessName: 'Plan & Petal Events',
  phone: '+1 (555) 123-4567'
};

export const businessDetails = {
  businessName: 'Plan & Petal Events',
  description: 'Full-service event planning and coordination specializing in weddings, corporate events, and celebrations. We bring your vision to life with attention to every detail.',
  address: '123 Blossom Street, Suite 400',
  city: 'San Francisco',
  state: 'CA',
  zipCode: '94102',
  taxId: 'XX-XXXXXXX',
  website: 'www.planandpetal.com',
  yearsInBusiness: 8
};

export const bankDetails = {
  accountHolder: 'Ava Reynolds',
  bankName: 'Chase Bank',
  accountNumber: '****4521',
  routingNumber: '****0210',
  accountType: 'Checking',
  currency: 'USD'
};

export const notifications = [
  {
    id: 'notif-001',
    type: 'booking' as const,
    title: 'New Booking Request',
    message: 'Leo Park requested Cocktail Catering for Oct 15',
    timestamp: '2024-10-05T10:15:00Z',
    isRead: false
  },
  {
    id: 'notif-002',
    type: 'message' as const,
    title: 'New Message',
    message: 'David Kim asked about adding an extra hour',
    timestamp: '2024-10-04T09:20:00Z',
    isRead: false
  },
  {
    id: 'notif-003',
    type: 'review' as const,
    title: 'New Review',
    message: 'Maya Chen left a 5-star review',
    timestamp: '2024-10-04T18:30:00Z',
    isRead: true
  },
  {
    id: 'notif-004',
    type: 'payment' as const,
    title: 'Payment Received',
    message: '$2,400 received for Garden Venue Package',
    timestamp: '2024-10-03T14:00:00Z',
    isRead: true
  },
  {
    id: 'notif-005',
    type: 'booking' as const,
    title: 'Booking Confirmed',
    message: 'James Thompson confirmed Live Band for Nov 5',
    timestamp: '2024-09-28T15:00:00Z',
    isRead: true
  }
];
