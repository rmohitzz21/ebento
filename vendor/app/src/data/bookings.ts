import type { Booking } from '@/types';

export const bookings: Booking[] = [
  {
    id: 'BK-1024',
    clientName: 'Maya Chen',
    clientEmail: 'maya.chen@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    eventDate: '2024-10-12',
    serviceId: 'svc-001',
    serviceName: 'Garden Venue Package',
    status: 'confirmed',
    amount: 2400,
    createdAt: '2024-09-15T10:00:00Z',
    notes: 'Outdoor ceremony preferred'
  },
  {
    id: 'BK-1023',
    clientName: 'Leo Park',
    clientEmail: 'leo.park@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    eventDate: '2024-10-15',
    serviceId: 'svc-002',
    serviceName: 'Cocktail Catering (50ppl)',
    status: 'pending',
    amount: 890,
    createdAt: '2024-09-18T14:30:00Z'
  },
  {
    id: 'BK-1022',
    clientName: 'Sam & Alex Johnson',
    clientEmail: 'sam.alex@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=200&q=80',
    eventDate: '2024-10-18',
    serviceId: 'svc-003',
    serviceName: 'Photo + Video Bundle',
    status: 'completed',
    amount: 1600,
    createdAt: '2024-09-01T09:00:00Z'
  },
  {
    id: 'BK-1021',
    clientName: 'Priya Nair',
    clientEmail: 'priya.nair@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    eventDate: '2024-10-22',
    serviceId: 'svc-004',
    serviceName: 'DJ + Lighting Set',
    status: 'cancelled',
    amount: 750,
    createdAt: '2024-09-10T11:00:00Z',
    notes: 'Client cancelled due to budget'
  },
  {
    id: 'BK-1020',
    clientName: 'Emma Wilson',
    clientEmail: 'emma.wilson@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    eventDate: '2024-10-25',
    serviceId: 'svc-005',
    serviceName: 'Floral Centerpieces',
    status: 'confirmed',
    amount: 420,
    createdAt: '2024-09-20T16:00:00Z'
  },
  {
    id: 'BK-1019',
    clientName: 'David Kim',
    clientEmail: 'david.kim@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    eventDate: '2024-10-28',
    serviceId: 'svc-006',
    serviceName: 'Luxury Limo (4hrs)',
    status: 'pending',
    amount: 680,
    createdAt: '2024-09-22T13:30:00Z'
  },
  {
    id: 'BK-1018',
    clientName: 'Sarah Martinez',
    clientEmail: 'sarah.m@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    eventDate: '2024-11-02',
    serviceId: 'svc-007',
    serviceName: 'Wedding Cake (3-tier)',
    status: 'confirmed',
    amount: 550,
    createdAt: '2024-09-25T10:00:00Z',
    notes: 'Vanilla and raspberry flavors'
  },
  {
    id: 'BK-1017',
    clientName: 'James Thompson',
    clientEmail: 'james.t@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    eventDate: '2024-11-05',
    serviceId: 'svc-008',
    serviceName: 'Live Band (4-piece)',
    status: 'confirmed',
    amount: 1200,
    createdAt: '2024-09-28T15:00:00Z'
  },
  {
    id: 'BK-1016',
    clientName: 'Lisa Wong',
    clientEmail: 'lisa.wong@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
    eventDate: '2024-11-08',
    serviceId: 'svc-001',
    serviceName: 'Garden Venue Package',
    status: 'pending',
    amount: 2400,
    createdAt: '2024-09-30T09:30:00Z'
  },
  {
    id: 'BK-1015',
    clientName: 'Michael Brown',
    clientEmail: 'michael.b@email.com',
    clientAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
    eventDate: '2024-11-12',
    serviceId: 'svc-003',
    serviceName: 'Photo + Video Bundle',
    status: 'confirmed',
    amount: 1600,
    createdAt: '2024-10-01T11:00:00Z'
  }
];
