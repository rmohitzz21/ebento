import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { FilterBar } from '@/components/common/FilterBar';
import { EmptyState } from '@/components/common/EmptyState';
import { bookings as allBookings } from '@/data';
import type { Booking } from '@/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'pending', label: 'Pending' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'completed', label: 'Completed' },
];

const paymentStatusOptions = [
  { value: 'all', label: 'All Payments' },
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
];

export function Bookings() {
  const [bookings] = useState<Booking[]>(allBookings);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        searchQuery === '' ||
        booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.serviceName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || booking.bookingStatus === statusFilter;

      const matchesPayment =
        paymentFilter === 'all' || booking.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [bookings, searchQuery, statusFilter, paymentFilter]);

  const columns = [
    {
      key: 'id',
      header: 'Booking ID',
      width: '12%',
      render: (booking: Booking) => (
        <span className="text-violet-400 font-medium">{booking.id}</span>
      ),
    },
    {
      key: 'userName',
      header: 'User',
      width: '15%',
    },
    {
      key: 'vendorName',
      header: 'Vendor',
      width: '15%',
    },
    {
      key: 'serviceName',
      header: 'Service',
      width: '18%',
      render: (booking: Booking) => (
        <span className="text-[#94A3B8] text-sm">{booking.serviceName}</span>
      ),
    },
    {
      key: 'eventDate',
      header: 'Event Date',
      width: '12%',
      render: (booking: Booking) => formatDate(booking.eventDate),
    },
    {
      key: 'paymentStatus',
      header: 'Payment',
      width: '10%',
      render: (booking: Booking) => <StatusBadge status={booking.paymentStatus} />,
    },
    {
      key: 'bookingStatus',
      header: 'Status',
      width: '10%',
      render: (booking: Booking) => <StatusBadge status={booking.bookingStatus} />,
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      width: '10%',
      render: (booking: Booking) => (
        <span className="text-white font-medium">
          {formatCurrency(booking.totalAmount)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '5%',
      render: (booking: Booking) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedBooking(booking);
            setShowDetailModal(true);
          }}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-violet-400 hover:bg-violet-500/10 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Bookings Management</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            View and manage all platform bookings
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-white font-medium">{bookings.length}</p>
            <p className="text-[#94A3B8] text-xs">Total Bookings</p>
          </div>
          <div className="text-right">
            <p className="text-emerald-400 font-medium">
              {formatCurrency(bookings.reduce((sum, b) => sum + b.totalAmount, 0))}
            </p>
            <p className="text-[#94A3B8] text-xs">Total Value</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <Input
            type="text"
            placeholder="Search bookings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'pl-10 pr-4 py-2',
              'bg-[#1A1D26] border-[#374151]',
              'text-white placeholder:text-[#64748B]',
              'focus:border-violet-500 focus:ring-violet-500/20',
              'rounded-xl'
            )}
          />
        </div>
        <FilterBar
          filters={[
            {
              key: 'status',
              label: 'Status',
              type: 'select',
              options: statusOptions,
            },
            {
              key: 'payment',
              label: 'Payment',
              type: 'select',
              options: paymentStatusOptions,
            },
          ]}
          onFilterChange={(filters) => {
            setStatusFilter(filters.status || 'all');
            setPaymentFilter(filters.payment || 'all');
          }}
        />
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {filteredBookings.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No bookings found"
            description="Try adjusting your search or filter criteria"
          />
        ) : (
          <DataTable
            columns={columns}
            data={filteredBookings}
            keyExtractor={(booking) => booking.id}
            onRowClick={(booking) => {
              setSelectedBooking(booking);
              setShowDetailModal(true);
            }}
          />
        )}
      </motion.div>

      {/* Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent
          className={cn(
            'bg-[#1A1D26] border-[#374151] text-white max-w-lg'
          )}
        >
          {selectedBooking && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold flex items-center gap-2">
                  <span className="text-violet-400">{selectedBooking.id}</span>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status Row */}
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-[#94A3B8] text-xs mb-1">Booking Status</p>
                    <StatusBadge status={selectedBooking.bookingStatus} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[#94A3B8] text-xs mb-1">Payment Status</p>
                    <StatusBadge status={selectedBooking.paymentStatus} />
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#252A3A]/50">
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">User</p>
                    <p className="text-white font-medium">{selectedBooking.userName}</p>
                  </div>
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Vendor</p>
                    <p className="text-white font-medium">{selectedBooking.vendorName}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[#94A3B8] text-xs mb-1">Service</p>
                    <p className="text-white">{selectedBooking.serviceName}</p>
                  </div>
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Event Date</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-violet-400" />
                      <p className="text-white">{formatDate(selectedBooking.eventDate)}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Booking Date</p>
                    <p className="text-white">{formatDate(selectedBooking.createdAt)}</p>
                  </div>
                </div>

                {/* Amount */}
                <div
                  className={cn(
                    'p-4 rounded-xl',
                    'bg-gradient-to-br from-violet-500/10 to-violet-600/5',
                    'border border-violet-500/20'
                  )}
                >
                  <p className="text-[#94A3B8] text-sm mb-1">Total Amount</p>
                  <p className="text-3xl font-bold text-white">
                    {formatCurrency(selectedBooking.totalAmount)}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
