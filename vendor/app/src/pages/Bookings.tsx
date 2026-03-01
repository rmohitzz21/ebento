import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Check,
  X,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui-custom/Badge';
import { EmptyState } from '@/components/ui-custom/EmptyState';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { bookings as initialBookings } from '@/data/bookings';
import type { Booking } from '@/types';
import { cn } from '@/lib/utils';

const statusOptions = ['all', 'confirmed', 'pending', 'completed', 'cancelled'];

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);

  const itemsPerPage = 5;

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAction = (booking: Booking, action: 'approve' | 'reject') => {
    setSelectedBooking(booking);
    setActionType(action);
    setIsActionModalOpen(true);
  };

  const confirmAction = () => {
    if (selectedBooking && actionType) {
      setBookings(prev => prev.map(b =>
        b.id === selectedBooking.id
          ? { ...b, status: actionType === 'approve' ? 'confirmed' : 'cancelled' }
          : b
      ));
      setIsActionModalOpen(false);
      setSelectedBooking(null);
      setActionType(null);
    }
  };

  const viewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsViewModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">Bookings</h1>
          <p className="text-[#6B6B82] mt-1">Manage all your event bookings</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6B82]" />
          <Input
            type="text"
            placeholder="Search bookings..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="pl-10 pr-10 h-11 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#F8F8FC]"
            >
              <X className="w-4 h-4 text-[#6B6B82]" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-[#6B6B82]" />
          <div className="flex items-center gap-1 bg-white rounded-xl border border-[#E7E7EF] p-1">
            {statusOptions.map(status => (
              <button
                key={status}
                onClick={() => { setStatusFilter(status); setCurrentPage(1); }}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors",
                  statusFilter === status
                    ? "bg-[#F3F0FF] text-[#6E56F8]"
                    : "text-[#6B6B82] hover:bg-[#F8F8FC]"
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-[28px] shadow-[0_18px_40px_rgba(27,27,47,0.10)] overflow-hidden"
      >
        {filteredBookings.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No bookings found"
            description="Try adjusting your search or filter criteria"
            actionLabel="Clear filters"
            onAction={() => { setSearchQuery(''); setStatusFilter('all'); }}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E7E7EF]">
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Booking ID</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Client</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Event Date</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Service</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Amount</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedBookings.map((booking, index) => (
                    <motion.tr
                      key={booking.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.04 }}
                      className="border-b border-[#E7E7EF] last:border-0 hover:bg-[#F8F8FC] transition-colors"
                    >
                      <td className="py-4 px-6">
                        <span className="font-medium text-[#1B1B2F]">{booking.id}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={booking.clientAvatar}
                            alt={booking.clientName}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <span className="font-medium text-[#1B1B2F]">{booking.clientName}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 text-[#6B6B82]">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(booking.eventDate).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-[#1B1B2F]">{booking.serviceName}</span>
                      </td>
                      <td className="py-4 px-6">
                        <Badge
                          variant={
                            booking.status === 'confirmed' ? 'success' :
                            booking.status === 'pending' ? 'warning' :
                            booking.status === 'completed' ? 'default' : 'error'
                          }
                          size="sm"
                        >
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-medium text-[#1B1B2F]">${booking.amount.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          {booking.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleAction(booking, 'approve')}
                                className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                                title="Approve"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleAction(booking, 'reject')}
                                className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                                title="Reject"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => viewBooking(booking)}
                            className="p-2 rounded-lg bg-[#F8F8FC] text-[#6B6B82] hover:bg-[#F3F0FF] hover:text-[#6E56F8] transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-[#E7E7EF]">
                <p className="text-sm text-[#6B6B82]">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, filteredBookings.length)} of{' '}
                  {filteredBookings.length} bookings
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg hover:bg-[#F8F8FC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        "w-9 h-9 rounded-lg text-sm font-medium transition-colors",
                        currentPage === page
                          ? "bg-[#6E56F8] text-white"
                          : "hover:bg-[#F8F8FC] text-[#6B6B82]"
                      )}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg hover:bg-[#F8F8FC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </motion.div>

      {/* View Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="rounded-3xl max-w-lg">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <img
                  src={selectedBooking.clientAvatar}
                  alt={selectedBooking.clientName}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-semibold text-[#1B1B2F]">{selectedBooking.clientName}</p>
                  <p className="text-sm text-[#6B6B82]">{selectedBooking.clientEmail}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8F8FC]">
                  <p className="text-xs text-[#6B6B82]">Booking ID</p>
                  <p className="font-medium text-[#1B1B2F]">{selectedBooking.id}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F8FC]">
                  <p className="text-xs text-[#6B6B82]">Event Date</p>
                  <p className="font-medium text-[#1B1B2F]">
                    {new Date(selectedBooking.eventDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F8FC]">
                <p className="text-xs text-[#6B6B82]">Service</p>
                <p className="font-medium text-[#1B1B2F]">{selectedBooking.serviceName}</p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F8FC]">
                <p className="text-xs text-[#6B6B82]">Amount</p>
                <p className="font-medium text-[#6E56F8] text-lg">${selectedBooking.amount.toLocaleString()}</p>
              </div>
              {selectedBooking.notes && (
                <div className="p-4 rounded-xl bg-[#F8F8FC]">
                  <p className="text-xs text-[#6B6B82]">Notes</p>
                  <p className="text-sm text-[#1B1B2F]">{selectedBooking.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Action Modal */}
      <Dialog open={isActionModalOpen} onOpenChange={setIsActionModalOpen}>
        <DialogContent className="rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Approve Booking' : 'Reject Booking'}
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to {actionType} the booking from {selectedBooking?.clientName}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsActionModalOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={confirmAction}
              className={cn(
                "rounded-xl",
                actionType === 'approve'
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-500 hover:bg-red-600"
              )}
            >
              {actionType === 'approve' ? 'Approve' : 'Reject'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
