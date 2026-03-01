import type { Conversation, Message } from '@/types';

export const conversations: Conversation[] = [
  {
    id: 'conv-001',
    participantName: 'Maya Chen',
    participantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    lastMessage: 'Perfect! See you on the 12th.',
    lastMessageTime: '2024-10-05T14:30:00Z',
    unreadCount: 0,
    isOnline: true
  },
  {
    id: 'conv-002',
    participantName: 'Leo Park',
    participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    lastMessage: 'Is the cocktail menu customizable?',
    lastMessageTime: '2024-10-05T10:15:00Z',
    unreadCount: 2,
    isOnline: false
  },
  {
    id: 'conv-003',
    participantName: 'Emma Wilson',
    participantAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    lastMessage: 'Thank you so much! The flowers were beautiful.',
    lastMessageTime: '2024-10-04T18:45:00Z',
    unreadCount: 0,
    isOnline: false
  },
  {
    id: 'conv-004',
    participantName: 'David Kim',
    participantAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    lastMessage: 'Can we add an extra hour?',
    lastMessageTime: '2024-10-04T09:20:00Z',
    unreadCount: 1,
    isOnline: true
  },
  {
    id: 'conv-005',
    participantName: 'Sarah Martinez',
    participantAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    lastMessage: 'The cake design looks amazing!',
    lastMessageTime: '2024-10-03T16:00:00Z',
    unreadCount: 0,
    isOnline: false
  },
  {
    id: 'conv-006',
    participantName: 'James Thompson',
    participantAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    lastMessage: 'What songs are in your repertoire?',
    lastMessageTime: '2024-10-03T11:30:00Z',
    unreadCount: 0,
    isOnline: true
  }
];

export const messages: Record<string, Message[]> = {
  'conv-001': [
    {
      id: 'msg-001',
      conversationId: 'conv-001',
      senderId: 'user-001',
      senderName: 'Maya Chen',
      senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      content: 'Hi! Is the Garden Venue available on Oct 12?',
      timestamp: '2024-09-15T10:00:00Z',
      isRead: true
    },
    {
      id: 'msg-002',
      conversationId: 'conv-001',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Yes—it is! Would you like a quote?',
      timestamp: '2024-09-15T10:30:00Z',
      isRead: true
    },
    {
      id: 'msg-003',
      conversationId: 'conv-001',
      senderId: 'user-001',
      senderName: 'Maya Chen',
      senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      content: 'Please! It\'s for our wedding. Around 100 guests.',
      timestamp: '2024-09-15T11:00:00Z',
      isRead: true
    },
    {
      id: 'msg-004',
      conversationId: 'conv-001',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Congratulations! I\'ve sent the quote to your email. The venue can accommodate 150 guests, so 100 will be perfect.',
      timestamp: '2024-09-15T14:00:00Z',
      isRead: true
    },
    {
      id: 'msg-005',
      conversationId: 'conv-001',
      senderId: 'user-001',
      senderName: 'Maya Chen',
      senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      content: 'Perfect! See you on the 12th.',
      timestamp: '2024-10-05T14:30:00Z',
      isRead: true
    }
  ],
  'conv-002': [
    {
      id: 'msg-006',
      conversationId: 'conv-002',
      senderId: 'user-002',
      senderName: 'Leo Park',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      content: 'Hello! I\'m interested in the cocktail catering for my company event.',
      timestamp: '2024-10-01T09:00:00Z',
      isRead: true
    },
    {
      id: 'msg-007',
      conversationId: 'conv-002',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Hi Leo! I\'d be happy to help. What date are you looking at?',
      timestamp: '2024-10-01T10:00:00Z',
      isRead: true
    },
    {
      id: 'msg-008',
      conversationId: 'conv-002',
      senderId: 'user-002',
      senderName: 'Leo Park',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      content: 'October 15th. We have about 45 people.',
      timestamp: '2024-10-01T10:30:00Z',
      isRead: true
    },
    {
      id: 'msg-009',
      conversationId: 'conv-002',
      senderId: 'user-002',
      senderName: 'Leo Park',
      senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      content: 'Is the cocktail menu customizable?',
      timestamp: '2024-10-05T10:15:00Z',
      isRead: false
    }
  ],
  'conv-003': [
    {
      id: 'msg-010',
      conversationId: 'conv-003',
      senderId: 'user-003',
      senderName: 'Emma Wilson',
      senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      content: 'The floral arrangements for my event were absolutely stunning!',
      timestamp: '2024-10-04T18:30:00Z',
      isRead: true
    },
    {
      id: 'msg-011',
      conversationId: 'conv-003',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Thank you Emma! I\'m so glad you loved them.',
      timestamp: '2024-10-04T18:40:00Z',
      isRead: true
    },
    {
      id: 'msg-012',
      conversationId: 'conv-003',
      senderId: 'user-003',
      senderName: 'Emma Wilson',
      senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      content: 'Thank you so much! The flowers were beautiful.',
      timestamp: '2024-10-04T18:45:00Z',
      isRead: true
    }
  ],
  'conv-004': [
    {
      id: 'msg-013',
      conversationId: 'conv-004',
      senderId: 'user-004',
      senderName: 'David Kim',
      senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      content: 'Hi, I booked the limo for Oct 28th.',
      timestamp: '2024-10-03T14:00:00Z',
      isRead: true
    },
    {
      id: 'msg-014',
      conversationId: 'conv-004',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Yes David, I have you confirmed for 4 hours starting at 6 PM.',
      timestamp: '2024-10-03T15:00:00Z',
      isRead: true
    },
    {
      id: 'msg-015',
      conversationId: 'conv-004',
      senderId: 'user-004',
      senderName: 'David Kim',
      senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      content: 'Can we add an extra hour?',
      timestamp: '2024-10-04T09:20:00Z',
      isRead: false
    }
  ],
  'conv-005': [
    {
      id: 'msg-016',
      conversationId: 'conv-005',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Hi Sarah! I\'ve attached the cake design mockup. Let me know what you think!',
      timestamp: '2024-10-02T10:00:00Z',
      isRead: true
    },
    {
      id: 'msg-017',
      conversationId: 'conv-005',
      senderId: 'user-005',
      senderName: 'Sarah Martinez',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'The cake design looks amazing!',
      timestamp: '2024-10-03T16:00:00Z',
      isRead: true
    }
  ],
  'conv-006': [
    {
      id: 'msg-018',
      conversationId: 'conv-006',
      senderId: 'user-006',
      senderName: 'James Thompson',
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      content: 'Hello! I\'m considering booking your band for my anniversary party.',
      timestamp: '2024-10-01T16:00:00Z',
      isRead: true
    },
    {
      id: 'msg-019',
      conversationId: 'conv-006',
      senderId: 'vendor',
      senderName: 'Ava Reynolds',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
      content: 'Hi James! We\'d love to be part of your celebration. What date are you looking at?',
      timestamp: '2024-10-02T09:00:00Z',
      isRead: true
    },
    {
      id: 'msg-020',
      conversationId: 'conv-006',
      senderId: 'user-006',
      senderName: 'James Thompson',
      senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      content: 'November 5th. What songs are in your repertoire?',
      timestamp: '2024-10-03T11:30:00Z',
      isRead: true
    }
  ]
};
