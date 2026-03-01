import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { AuthProvider } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { Toaster } from '@/components/ui/sonner';

// Pages
import {
  Dashboard,
  VendorManagement,
  UserManagement,
  ServiceCategories,
  Bookings,
  WithdrawRequests,
  PlatformEarnings,
  Reviews,
  Reports,
  Settings,
} from '@/pages';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout title="Dashboard Overview" />}>
              <Route index element={<Dashboard />} />
            </Route>
            <Route
              path="/vendors"
              element={
                <Layout
                  title="Vendor Management"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Vendors' }]}
                />
              }
            >
              <Route index element={<VendorManagement />} />
            </Route>
            <Route
              path="/users"
              element={
                <Layout
                  title="User Management"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Users' }]}
                />
              }
            >
              <Route index element={<UserManagement />} />
            </Route>
            <Route
              path="/categories"
              element={
                <Layout
                  title="Service Categories"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Categories' }]}
                />
              }
            >
              <Route index element={<ServiceCategories />} />
            </Route>
            <Route
              path="/bookings"
              element={
                <Layout
                  title="Bookings Management"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Bookings' }]}
                />
              }
            >
              <Route index element={<Bookings />} />
            </Route>
            <Route
              path="/withdrawals"
              element={
                <Layout
                  title="Withdraw Requests"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Withdrawals' }]}
                />
              }
            >
              <Route index element={<WithdrawRequests />} />
            </Route>
            <Route
              path="/earnings"
              element={
                <Layout
                  title="Platform Earnings"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Earnings' }]}
                />
              }
            >
              <Route index element={<PlatformEarnings />} />
            </Route>
            <Route
              path="/reviews"
              element={
                <Layout
                  title="Reviews & Ratings"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Reviews' }]}
                />
              }
            >
              <Route index element={<Reviews />} />
            </Route>
            <Route
              path="/reports"
              element={
                <Layout
                  title="Reports & Disputes"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Reports' }]}
                />
              }
            >
              <Route index element={<Reports />} />
            </Route>
            <Route
              path="/settings"
              element={
                <Layout
                  title="Settings"
                  breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Settings' }]}
                />
              }
            >
              <Route index element={<Settings />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1A1D26',
              border: '1px solid #374151',
              color: '#fff',
            },
          }}
        />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
