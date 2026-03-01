import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Clock,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Plus,
  Send,
  Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/ui-custom/StatCard';
import { Badge } from '@/components/ui-custom/Badge';
import { RevenueChart } from '@/components/charts/RevenueChart';
import { bookings } from '@/data/bookings';
import { revenueData } from '@/data/transactions';
import { conversations } from '@/data/messages';
import { calendarEvents } from '@/data/calendar';
import { cn } from '@/lib/utils';

export function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const stats = {
    totalBookings: 124,
    pendingRequests: 6,
    totalEarnings: 48200,
    monthlyRevenue: 8420,
    bookingChange: 12,
    earningsChange: 8
  };

  const recentBookings = bookings.slice(0, 5);
  const recentMessages = conversations.slice(0, 4);
  const upcomingEvents = calendarEvents
    .filter(e => new Date(e.date) >= new Date())
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-[28px] p-8 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-2xl lg:text-3xl font-semibold text-[#1B1B2F]">
              Manage your events.
            </h1>
            <p className="text-[#6B6B82] max-w-md">
              Keep every booking on track—from first inquiry to final thank-you.
            </p>
            <Button 
              className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl gap-2 mt-2"
            >
              View calendar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80'
              ].map((avatar, i) => (
                <img
                  key={i}
                  src={avatar}
                  alt=""
                  className="w-12 h-12 rounded-xl border-2 border-white object-cover"
                />
              ))}
            </div>
            <div className="bg-[#F3F0FF] rounded-xl px-4 py-3">
              <p className="text-2xl font-semibold text-[#6E56F8]">12</p>
              <p className="text-xs text-[#6B6B82]">events today</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={CalendarDays}
          change={stats.bookingChange}
          isLoading={isLoading}
          delay={0}
        />
        <StatCard
          title="Pending Requests"
          value={stats.pendingRequests}
          icon={Clock}
          iconBgColor="bg-amber-50"
          iconColor="text-amber-600"
          isLoading={isLoading}
          delay={100}
        />
        <StatCard
          title="Total Earnings"
          value={stats.totalEarnings}
          icon={DollarSign}
          change={stats.earningsChange}
          isCurrency
          iconBgColor="bg-green-50"
          iconColor="text-green-600"
          isLoading={isLoading}
          delay={200}
        />
        <StatCard
          title="Monthly Revenue"
          value={stats.monthlyRevenue}
          icon={TrendingUp}
          change={stats.earningsChange}
          isCurrency
          iconBgColor="bg-blue-50"
          iconColor="text-blue-600"
          isLoading={isLoading}
          delay={300}
        />
      </div>

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <RevenueChart data={revenueData} isLoading={isLoading} />
        </div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-[#1B1B2F]">Recent Bookings</h3>
            <Button variant="ghost" size="sm" className="text-[#6E56F8]">
              View all
            </Button>
          </div>
          <div className="space-y-4">
            {recentBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F8F8FC] transition-colors cursor-pointer"
              >
                <img
                  src={booking.clientAvatar}
                  alt={booking.clientName}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-[#1B1B2F] truncate">{booking.clientName}</p>
                  <p className="text-xs text-[#6B6B82]">{booking.serviceName}</p>
                </div>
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-[#1B1B2F]">Upcoming Events</h3>
            <Button variant="ghost" size="sm" className="text-[#6E56F8]">
              View calendar
            </Button>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.06 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#F8F8FC] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F3F0FF] flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-[#6B6B82]">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                  <span className="text-lg font-semibold text-[#6E56F8]">
                    {new Date(event.date).getDate()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-[#1B1B2F] truncate">{event.title}</p>
                  <p className="text-xs text-[#6B6B82]">{event.time} • {event.serviceName}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Messages */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-[#1B1B2F]">Recent Messages</h3>
            <Button variant="ghost" size="sm" className="text-[#6E56F8]">
              View all
            </Button>
          </div>
          <div className="space-y-4">
            {recentMessages.map((conversation, index) => (
              <motion.div
                key={conversation.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F8F8FC] transition-colors cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={conversation.participantAvatar}
                    alt={conversation.participantName}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  {conversation.isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm text-[#1B1B2F]">{conversation.participantName}</p>
                    {conversation.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#6E56F8] text-white text-xs flex items-center justify-center">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6B6B82] truncate">{conversation.lastMessage}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
        >
          <h3 className="font-semibold text-[#1B1B2F] mb-6">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { label: 'New Quote', icon: Briefcase, color: 'bg-[#F3F0FF] text-[#6E56F8]' },
              { label: 'Send Message', icon: Send, color: 'bg-blue-50 text-blue-600' },
              { label: 'Add Service', icon: Plus, color: 'bg-green-50 text-green-600' }
            ].map((action, index) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.08 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-[#F8F8FC] hover:bg-[#F3F0FF] transition-colors text-left"
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", action.color)}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-[#1B1B2F]">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
