import type { CalendarEvent } from '@/types';

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'evt-001',
    date: '2024-10-12',
    title: 'Chen Wedding',
    clientName: 'Maya Chen',
    serviceName: 'Garden Venue Package',
    time: '14:00',
    status: 'confirmed'
  },
  {
    id: 'evt-002',
    date: '2024-10-15',
    title: 'Park Corporate Event',
    clientName: 'Leo Park',
    serviceName: 'Cocktail Catering',
    time: '18:00',
    status: 'pending'
  },
  {
    id: 'evt-003',
    date: '2024-10-18',
    title: 'Johnson Anniversary',
    clientName: 'Sam & Alex Johnson',
    serviceName: 'Photo + Video',
    time: '16:00',
    status: 'confirmed'
  },
  {
    id: 'evt-004',
    date: '2024-10-20',
    title: 'Wilson Birthday',
    clientName: 'Emma Wilson',
    serviceName: 'Floral Centerpieces',
    time: '12:00',
    status: 'confirmed'
  },
  {
    id: 'evt-005',
    date: '2024-10-22',
    title: 'Kim Wedding Transport',
    clientName: 'David Kim',
    serviceName: 'Luxury Limo',
    time: '15:00',
    status: 'confirmed'
  },
  {
    id: 'evt-006',
    date: '2024-10-25',
    title: 'Martinez Wedding Cake',
    clientName: 'Sarah Martinez',
    serviceName: 'Wedding Cake',
    time: '10:00',
    status: 'confirmed'
  },
  {
    id: 'evt-007',
    date: '2024-10-28',
    title: 'Thompson Party',
    clientName: 'James Thompson',
    serviceName: 'Live Band',
    time: '19:00',
    status: 'confirmed'
  },
  {
    id: 'evt-008',
    date: '2024-11-02',
    title: 'Lee Corporate Lunch',
    clientName: 'Jennifer Lee',
    serviceName: 'Catering Package',
    time: '12:00',
    status: 'pending'
  },
  {
    id: 'evt-009',
    date: '2024-11-05',
    title: 'Brown Wedding',
    clientName: 'Michael Brown',
    serviceName: 'Photo + Video',
    time: '14:00',
    status: 'confirmed'
  },
  {
    id: 'evt-010',
    date: '2024-11-08',
    title: 'Wong Engagement',
    clientName: 'Lisa Wong',
    serviceName: 'Garden Venue',
    time: '17:00',
    status: 'pending'
  },
  {
    id: 'evt-011',
    date: '2024-11-12',
    title: 'Davis Birthday',
    clientName: 'Robert Davis',
    serviceName: 'DJ + Lighting',
    time: '20:00',
    status: 'confirmed'
  },
  {
    id: 'evt-012',
    date: '2024-11-15',
    title: 'Garcia Wedding',
    clientName: 'Maria Garcia',
    serviceName: 'Full Package',
    time: '15:00',
    status: 'confirmed'
  }
];

export const getEventsForDate = (date: string): CalendarEvent[] => {
  return calendarEvents.filter(event => event.date === date);
};

export const getEventsForMonth = (year: number, month: number): CalendarEvent[] => {
  return calendarEvents.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.getFullYear() === year && eventDate.getMonth() === month;
  });
};
