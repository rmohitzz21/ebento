
import { motion } from 'framer-motion';
import {
  Users,
  UserCog,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatCard } from '@/components/common/StatCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Avatar } from '@/components/common/Avatar';
import { LineChart } from '@/components/charts/LineChart';
import { BarChart } from '@/components/charts/BarChart';
import { AreaChart } from '@/components/charts/AreaChart';
import {
  dashboardStats,
  monthlyRevenueData,
  bookingTrendsData,
  vendorGrowthData,
  pendingWithdrawalsCount,
  pendingWithdrawalsTotal,
  getRecentVendors,
  getRecentBookings,
} from '@/data';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Dashboard() {
  

  const recentVendors = getRecentVendors(5);
  const recentBookings = getRecentBookings(5);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Vendors"
            value={dashboardStats.totalVendors}
            trend={{ value: dashboardStats.trends.vendors, isPositive: true }}
            icon={UserCog}
            color="purple"
            delay={0}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Vendors"
            value={dashboardStats.activeVendors}
            trend={{ value: dashboardStats.trends.activeVendors, isPositive: true }}
            icon={UserCog}
            color="blue"
            delay={0.05}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Users"
            value={dashboardStats.totalUsers}
            trend={{ value: dashboardStats.trends.users, isPositive: true }}
            icon={Users}
            color="green"
            delay={0.1}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Bookings"
            value={dashboardStats.totalBookings}
            trend={{ value: dashboardStats.trends.bookings, isPositive: true }}
            icon={Calendar}
            color="amber"
            delay={0.15}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(dashboardStats.totalRevenue)}
            trend={{ value: dashboardStats.trends.revenue, isPositive: true }}
            icon={DollarSign}
            color="cyan"
            delay={0.2}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Commission"
            value={formatCurrency(dashboardStats.platformCommission)}
            trend={{ value: dashboardStats.trends.commission, isPositive: true }}
            icon={TrendingUp}
            color="purple"
            delay={0.25}
          />
        </motion.div>
      </motion.div>

      {/* Pending Withdrawals Alert */}
      {pendingWithdrawalsCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={cn(
            'rounded-xl p-4',
            'bg-gradient-to-r from-amber-500/10 to-amber-600/5',
            'border border-amber-500/30',
            'flex items-center justify-between'
          )}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-white font-medium">
                {pendingWithdrawalsCount} Pending Withdrawal Requests
              </p>
              <p className="text-amber-400/80 text-sm">
                Total amount: {formatCurrency(pendingWithdrawalsTotal)}
              </p>
            </div>
          </div>
          <Link to="/withdrawals">
            <Button
              variant="outline"
              className="bg-transparent border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
            >
              Review
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      )}

      {/* Charts Row */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div
          variants={itemVariants}
          className={cn(
            'rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Monthly Revenue</h3>
          <LineChart data={monthlyRevenueData} height={250} />
        </motion.div>
        <motion.div
          variants={itemVariants}
          className={cn(
            'rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Booking Trends</h3>
          <BarChart data={bookingTrendsData} color="#3B82F6" height={250} />
        </motion.div>
        <motion.div
          variants={itemVariants}
          className={cn(
            'rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Vendor Growth</h3>
          <AreaChart data={vendorGrowthData} color="#10B981" height={250} />
        </motion.div>
      </motion.div>

      {/* Recent Activity Row */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Recent Vendors */}
        <motion.div
          variants={itemVariants}
          className={cn(
            'rounded-xl overflow-hidden',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <div className="p-5 border-b border-[#374151]/50 flex items-center justify-between">
            <h3 className="text-white font-semibold">Recent Vendor Registrations</h3>
            <Link to="/vendors">
              <Button
                variant="ghost"
                size="sm"
                className="text-violet-400 hover:text-violet-300 hover:bg-violet-500/10"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-[#374151]/50">
            {recentVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="p-4 flex items-center justify-between hover:bg-[#252A3A]/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={vendor.name} size="sm" />
                  <div>
                    <p className="text-white font-medium text-sm">{vendor.name}</p>
                    <p className="text-[#94A3B8] text-xs">{vendor.businessName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={vendor.status} />
                  <span className="text-[#64748B] text-xs">
                    {formatDate(vendor.joinDate)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          variants={itemVariants}
          className={cn(
            'rounded-xl overflow-hidden',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <div className="p-5 border-b border-[#374151]/50 flex items-center justify-between">
            <h3 className="text-white font-semibold">Recent Bookings</h3>
            <Link to="/bookings">
              <Button
                variant="ghost"
                size="sm"
                className="text-violet-400 hover:text-violet-300 hover:bg-violet-500/10"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-[#374151]/50">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="p-4 flex items-center justify-between hover:bg-[#252A3A]/30 transition-colors"
              >
                <div>
                  <p className="text-white font-medium text-sm">{booking.id}</p>
                  <p className="text-[#94A3B8] text-xs">
                    {booking.userName} → {booking.vendorName}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium text-sm">
                    {formatCurrency(booking.totalAmount)}
                  </span>
                  <StatusBadge status={booking.bookingStatus} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
