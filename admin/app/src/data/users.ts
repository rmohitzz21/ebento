import type { User } from '@/types';

export const users: User[] = [
  {
    id: 'u1',
    name: 'Alexandra Smith',
    email: 'alex.smith@email.com',
    avatar: 'AS',
    totalBookings: 3,
    status: 'active',
    joinDate: '2024-01-10',
    phone: '+1 (555) 100-1001',
  },
  {
    id: 'u2',
    name: 'Brandon Lee',
    email: 'brandon.lee@email.com',
    avatar: 'BL',
    totalBookings: 1,
    status: 'active',
    joinDate: '2024-02-15',
    phone: '+1 (555) 100-1002',
  },
  {
    id: 'u3',
    name: 'Catherine Wong',
    email: 'cat.wong@email.com',
    avatar: 'CW',
    totalBookings: 5,
    status: 'active',
    joinDate: '2023-12-05',
    phone: '+1 (555) 100-1003',
  },
  {
    id: 'u4',
    name: 'Derek Johnson',
    email: 'derek.j@email.com',
    avatar: 'DJ',
    totalBookings: 0,
    status: 'suspended',
    joinDate: '2024-03-20',
    phone: '+1 (555) 100-1004',
  },
  {
    id: 'u5',
    name: 'Emma Garcia',
    email: 'emma.g@email.com',
    avatar: 'EG',
    totalBookings: 2,
    status: 'active',
    joinDate: '2024-01-25',
    phone: '+1 (555) 100-1005',
  },
  {
    id: 'u6',
    name: 'Frank Miller',
    email: 'frank.m@email.com',
    avatar: 'FM',
    totalBookings: 4,
    status: 'active',
    joinDate: '2023-11-15',
    phone: '+1 (555) 100-1006',
  },
  {
    id: 'u7',
    name: 'Grace Park',
    email: 'grace.park@email.com',
    avatar: 'GP',
    totalBookings: 1,
    status: 'active',
    joinDate: '2024-04-10',
    phone: '+1 (555) 100-1007',
  },
  {
    id: 'u8',
    name: 'Henry Clark',
    email: 'henry.c@email.com',
    avatar: 'HC',
    totalBookings: 6,
    status: 'active',
    joinDate: '2023-10-20',
    phone: '+1 (555) 100-1008',
  },
  {
    id: 'u9',
    name: 'Isabella Rossi',
    email: 'bella.rossi@email.com',
    avatar: 'IR',
    totalBookings: 2,
    status: 'active',
    joinDate: '2024-02-28',
    phone: '+1 (555) 100-1009',
  },
  {
    id: 'u10',
    name: 'Jack Thompson',
    email: 'jack.t@email.com',
    avatar: 'JT',
    totalBookings: 0,
    status: 'suspended',
    joinDate: '2024-05-01',
    phone: '+1 (555) 100-1010',
  },
  {
    id: 'u11',
    name: 'Kelly Adams',
    email: 'kelly.a@email.com',
    avatar: 'KA',
    totalBookings: 3,
    status: 'active',
    joinDate: '2024-01-05',
    phone: '+1 (555) 100-1011',
  },
  {
    id: 'u12',
    name: 'Lucas Martin',
    email: 'lucas.m@email.com',
    avatar: 'LM',
    totalBookings: 1,
    status: 'active',
    joinDate: '2024-03-15',
    phone: '+1 (555) 100-1012',
  },
];

export const getUserById = (id: string): User | undefined => {
  return users.find(u => u.id === id);
};

export const getUsersByStatus = (status: User['status']): User[] => {
  return users.filter(u => u.status === status);
};

export const getRecentUsers = (limit: number = 5): User[] => {
  return [...users]
    .sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime())
    .slice(0, limit);
};
