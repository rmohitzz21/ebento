# Eventify Admin Dashboard - Technical Specification

## 1. TECHNOLOGY STACK

### Core Technologies
- **Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 3.4+
- **UI Components:** shadcn/ui
- **Routing:** React Router v6
- **State Management:** React Context API + useReducer
- **Animation:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Date Handling:** date-fns

### Additional Libraries
- **Class Utilities:** clsx, tailwind-merge
- **Form Handling:** React Hook Form (optional)
- **Validation:** Zod (optional)
- **Notifications:** Sonner (toast notifications)

---

## 2. PROJECT STRUCTURE

```
/mnt/okcomputer/output/app/
├── public/
│   └── (static assets)
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── layout/                # Layout components
│   │   │   ├── Layout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── MobileSidebar.tsx
│   │   ├── common/                # Reusable components
│   │   │   ├── StatCard.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Drawer.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── SkeletonCard.tsx
│   │   │   ├── SearchInput.tsx
│   │   │   └── Avatar.tsx
│   │   └── charts/                # Chart components
│   │       ├── LineChart.tsx
│   │       ├── BarChart.tsx
│   │       ├── AreaChart.tsx
│   │       └── PieChart.tsx
│   ├── pages/                     # Page components
│   │   ├── Dashboard.tsx
│   │   ├── VendorManagement.tsx
│   │   ├── UserManagement.tsx
│   │   ├── ServiceCategories.tsx
│   │   ├── Bookings.tsx
│   │   ├── WithdrawRequests.tsx
│   │   ├── PlatformEarnings.tsx
│   │   ├── Reviews.tsx
│   │   ├── Reports.tsx
│   │   └── Settings.tsx
│   ├── context/                   # React Context
│   │   ├── AppContext.tsx
│   │   ├── AuthContext.tsx
│   │   └── NotificationContext.tsx
│   ├── hooks/                     # Custom hooks
│   │   ├── useLocalStorage.ts
│   │   ├── useDebounce.ts
│   │   ├── usePagination.ts
│   │   └── useSidebar.ts
│   ├── data/                      # Mock data
│   │   ├── vendors.ts
│   │   ├── users.ts
│   │   ├── bookings.ts
│   │   ├── categories.ts
│   │   ├── transactions.ts
│   │   ├── withdrawRequests.ts
│   │   ├── reviews.ts
│   │   ├── reports.ts
│   │   └── dashboard.ts
│   ├── types/                     # TypeScript types
│   │   ├── index.ts
│   │   ├── vendor.ts
│   │   ├── user.ts
│   │   ├── booking.ts
│   │   ├── category.ts
│   │   ├── transaction.ts
│   │   └── common.ts
│   ├── lib/                       # Utilities
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── formatters.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 3. COMPONENT ARCHITECTURE

### Layout Components

#### Layout.tsx
```typescript
interface LayoutProps {
  children: React.ReactNode;
}
```
- Main layout wrapper
- Contains Sidebar, Header, and content area
- Handles responsive behavior

#### Sidebar.tsx
```typescript
interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}
```
- Navigation menu
- Collapsible on tablet/mobile
- Active state highlighting

#### Header.tsx
```typescript
interface HeaderProps {
  title: string;
  breadcrumb?: { label: string; path?: string }[];
}
```
- Page title and breadcrumb
- Global search
- Notifications
- Profile dropdown

### Common Components

#### StatCard.tsx
```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: LucideIcon;
  color?: 'purple' | 'blue' | 'green' | 'amber' | 'red';
}
```

#### DataTable.tsx
```typescript
interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  pagination?: PaginationConfig;
  onRowClick?: (row: T) => void;
  actions?: (row: T) => React.ReactNode;
}

interface Column<T> {
  key: string;
  header: string;
  width?: string;
  render?: (row: T) => React.ReactNode;
}
```

#### StatusBadge.tsx
```typescript
interface StatusBadgeProps {
  status: 'active' | 'pending' | 'suspended' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  children: React.ReactNode;
}
```

#### FilterBar.tsx
```typescript
interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'date' | 'search';
  options?: { value: string; label: string }[];
}

interface FilterBarProps {
  filters: FilterConfig[];
  onFilterChange: (filters: Record<string, any>) => void;
  onReset?: () => void;
}
```

### Chart Components

#### LineChart.tsx
```typescript
interface LineChartProps {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
}
```

#### BarChart.tsx
```typescript
interface BarChartProps {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
}
```

#### PieChart.tsx
```typescript
interface PieChartProps {
  data: { name: string; value: number; color?: string }[];
  height?: number;
}
```

---

## 4. STATE MANAGEMENT

### AppContext

```typescript
interface AppState {
  sidebarCollapsed: boolean;
  theme: 'dark';
  notifications: Notification[];
}

type AppAction =
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };
```

### AuthContext (Mock)

```typescript
interface AuthState {
  user: AdminUser | null;
  isAuthenticated: boolean;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'super_admin' | 'admin';
}
```

---

## 5. TYPE DEFINITIONS

### Vendor Types

```typescript
interface Vendor {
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

interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}
```

### User Types

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  totalBookings: number;
  status: 'active' | 'suspended';
  joinDate: string;
  phone?: string;
}
```

### Booking Types

```typescript
interface Booking {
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
```

### Category Types

```typescript
interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  serviceCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}
```

### Transaction Types

```typescript
interface Transaction {
  id: string;
  type: 'booking' | 'withdrawal' | 'refund' | 'commission';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  relatedId?: string;
}
```

### Withdraw Request Types

```typescript
interface WithdrawRequest {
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
```

### Review Types

```typescript
interface Review {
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
```

### Report Types

```typescript
interface Report {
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
```

---

## 6. ROUTING STRUCTURE

```typescript
const routes = [
  { path: '/', element: <Dashboard />, label: 'Dashboard Overview' },
  { path: '/vendors', element: <VendorManagement />, label: 'Vendor Management' },
  { path: '/users', element: <UserManagement />, label: 'User Management' },
  { path: '/categories', element: <ServiceCategories />, label: 'Service Categories' },
  { path: '/bookings', element: <Bookings />, label: 'Bookings' },
  { path: '/withdrawals', element: <WithdrawRequests />, label: 'Withdraw Requests' },
  { path: '/earnings', element: <PlatformEarnings />, label: 'Platform Earnings' },
  { path: '/reviews', element: <Reviews />, label: 'Reviews & Ratings' },
  { path: '/reports', element: <Reports />, label: 'Reports / Disputes' },
  { path: '/settings', element: <Settings />, label: 'Settings' },
];
```

---

## 7. ANIMATION IMPLEMENTATION

### Page Transitions

```typescript
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.3,
  ease: [0.4, 0, 0.2, 1],
};
```

### Card Stagger Animation

```typescript
const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};
```

### Hover Effects

```typescript
const hoverVariants = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -2 },
};
```

### Sidebar Animation

```typescript
const sidebarVariants = {
  expanded: { width: 280 },
  collapsed: { width: 80 },
};
```

---

## 8. UTILITY FUNCTIONS

### Formatters

```typescript
// Currency formatter
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Date formatter
const formatDate = (date: string | Date): string => {
  return format(new Date(date), 'MMM dd, yyyy');
};

// Number formatter
const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};
```

### Color Utilities

```typescript
const getStatusColor = (status: string): string => {
  const colors = {
    active: 'bg-emerald-500/20 text-emerald-400',
    pending: 'bg-amber-500/20 text-amber-400',
    suspended: 'bg-red-500/20 text-red-400',
    approved: 'bg-emerald-500/20 text-emerald-400',
    rejected: 'bg-red-500/20 text-red-400',
    completed: 'bg-emerald-500/20 text-emerald-400',
    cancelled: 'bg-red-500/20 text-red-400',
  };
  return colors[status] || 'bg-slate-500/20 text-slate-400';
};
```

---

## 9. MOCK DATA STRUCTURE

### Dashboard Stats

```typescript
const dashboardStats = {
  totalVendors: 1248,
  activeVendors: 892,
  totalUsers: 15420,
  totalBookings: 3847,
  totalRevenue: 284520,
  platformCommission: 42678,
  trends: {
    vendors: 12,
    activeVendors: 8,
    users: 24,
    bookings: 18,
    revenue: 32,
    commission: 28,
  },
};
```

### Chart Data

```typescript
const monthlyRevenue = [
  { name: 'Jan', value: 42000 },
  { name: 'Feb', value: 38000 },
  { name: 'Mar', value: 55000 },
  { name: 'Apr', value: 48000 },
  { name: 'May', value: 62000 },
  { name: 'Jun', value: 71000 },
];

const bookingTrends = [
  { name: 'Jan', value: 450 },
  { name: 'Feb', value: 520 },
  { name: 'Mar', value: 480 },
  { name: 'Apr', value: 600 },
  { name: 'May', value: 720 },
  { name: 'Jun', value: 850 },
];
```

---

## 10. PERFORMANCE CONSIDERATIONS

### Optimization Strategies

1. **Code Splitting**
   - Lazy load page components
   - Separate vendor chunks

2. **Memoization**
   - useMemo for expensive calculations
   - useCallback for event handlers
   - React.memo for pure components

3. **Virtualization**
   - Virtual scroll for large tables
   - Windowing for long lists

4. **Asset Optimization**
   - Compress images
   - Tree-shake unused code
   - Minify CSS/JS

5. **State Management**
   - Keep state minimal
   - Avoid unnecessary re-renders
   - Use selectors for derived data

---

## 11. ACCESSIBILITY REQUIREMENTS

### A11y Checklist

- [ ] Keyboard navigation support
- [ ] Focus indicators visible
- [ ] ARIA labels on interactive elements
- [ ] Semantic HTML structure
- [ ] Color contrast ratio ≥ 4.5:1
- [ ] Screen reader tested
- [ ] Reduced motion support
- [ ] Alt text for images

---

## 12. TESTING STRATEGY

### Test Types

1. **Unit Tests**
   - Component rendering
   - Utility functions
   - Hook behavior

2. **Integration Tests**
   - Page interactions
   - Data flow
   - API integration (when ready)

3. **E2E Tests**
   - Critical user flows
   - Navigation
   - Form submissions

---

This technical specification provides a comprehensive guide for implementing the Eventify Admin Dashboard with a scalable, maintainable architecture.