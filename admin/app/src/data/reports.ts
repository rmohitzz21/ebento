import type { Report } from '@/types';

export const reports: Report[] = [
  {
    id: 'rep1',
    type: 'vendor',
    reportedId: 'v5',
    reportedName: 'Amanda Foster - Gourmet Catering',
    reporterId: 'u4',
    reporterName: 'Derek Johnson',
    reason: 'Poor Service Quality',
    description: 'The caterer arrived 2 hours late and the food quality was subpar. Many guests complained.',
    date: '2024-05-21',
    status: 'open',
  },
  {
    id: 'rep2',
    type: 'vendor',
    reportedId: 'v10',
    reportedName: 'Christopher Brown - Light & Sound Tech',
    reporterId: 'u8',
    reporterName: 'Henry Clark',
    reason: 'Damaged Equipment',
    description: 'Rented lighting equipment arrived with several broken pieces. Vendor refused to refund.',
    date: '2024-06-02',
    status: 'open',
  },
  {
    id: 'rep3',
    type: 'user',
    reportedId: 'u4',
    reportedName: 'Derek Johnson',
    reporterId: 'v5',
    reporterName: 'Amanda Foster',
    reason: 'False Complaint',
    description: 'User is making false claims about our service. We have evidence of timely delivery.',
    date: '2024-05-22',
    status: 'resolved',
  },
  {
    id: 'rep4',
    type: 'booking',
    reportedId: 'BK-2024-006',
    reportedName: 'Booking #BK-2024-006',
    reporterId: 'u8',
    reporterName: 'Henry Clark',
    reason: 'Payment Dispute',
    description: 'I was charged twice for this booking. Need refund for the duplicate charge.',
    date: '2024-05-12',
    status: 'resolved',
  },
  {
    id: 'rep5',
    type: 'vendor',
    reportedId: 'v12',
    reportedName: 'Daniel Taylor - Party Rentals Plus',
    reporterId: 'u10',
    reporterName: 'Jack Thompson',
    reason: 'No Show',
    description: 'Vendor did not show up on the event day and is not responding to calls or emails.',
    date: '2024-06-14',
    status: 'open',
  },
  {
    id: 'rep6',
    type: 'user',
    reportedId: 'u10',
    reportedName: 'Jack Thompson',
    reporterId: 'v12',
    reporterName: 'Daniel Taylor',
    reason: 'Harassment',
    description: 'User has been sending threatening messages after contract cancellation.',
    date: '2024-06-15',
    status: 'dismissed',
  },
  {
    id: 'rep7',
    type: 'booking',
    reportedId: 'BK-2024-012',
    reportedName: 'Booking #BK-2024-012',
    reporterId: 'u3',
    reporterName: 'Catherine Wong',
    reason: 'Refund Request',
    description: 'Cancelled booking 2 weeks in advance but still have not received refund.',
    date: '2024-06-05',
    status: 'resolved',
  },
  {
    id: 'rep8',
    type: 'vendor',
    reportedId: 'v3',
    reportedName: 'Emily Rodriguez - Floral Dreams',
    reporterId: 'u7',
    reporterName: 'Grace Park',
    reason: 'Misrepresentation',
    description: 'The flowers delivered were completely different from what was agreed upon.',
    date: '2024-06-16',
    status: 'open',
  },
];

export const getReportsByType = (type: Report['type']): Report[] => {
  return reports.filter(r => r.type === type);
};

export const getOpenReports = (): Report[] => {
  return reports.filter(r => r.status === 'open');
};

export const getReportsByStatus = (status: Report['status']): Report[] => {
  return reports.filter(r => r.status === status);
};

export const getRecentReports = (limit: number = 5): Report[] => {
  return [...reports]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};
