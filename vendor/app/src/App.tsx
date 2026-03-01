import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Dashboard } from '@/pages/Dashboard';
import { Services } from '@/pages/Services';
import { AddService } from '@/pages/AddService';
import { Bookings } from '@/pages/Bookings';
import { Messages } from '@/pages/Messages';
import { Earnings } from '@/pages/Earnings';
import { Reviews } from '@/pages/Reviews';
import { Calendar } from '@/pages/Calendar';
import { Withdraw } from '@/pages/Withdraw';
import { Settings } from '@/pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="services/add" element={<AddService />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="messages" element={<Messages />} />
          <Route path="earnings" element={<Earnings />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="withdraw" element={<Withdraw />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
