import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
} from 'lucide-react';
import { DataTable } from '@/components/common/DataTable';
import { LineChart } from '@/components/charts/LineChart';
import { PieChart } from '@/components/charts/PieChart';
import {
  transactions,
  monthlyRevenueData,
  revenueBreakdownData,
  commissionBreakdownData,
  getTotalRevenue,
  getTotalCommission,
  getTotalPayouts,
} from '@/data';
import type { Transaction } from '@/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

export function PlatformEarnings() {
  const [transactionData] = useState<Transaction[]>(transactions);

  const totalRevenue = getTotalRevenue();
  const totalCommission = getTotalCommission();
  const totalPayouts = getTotalPayouts();
  const netProfit = totalCommission;

  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: 'purple' as const,
      trend: { value: 32, isPositive: true },
    },
    {
      title: 'Total Commission',
      value: formatCurrency(totalCommission),
      icon: TrendingUp,
      color: 'green' as const,
      trend: { value: 28, isPositive: true },
    },
    {
      title: 'Vendor Payouts',
      value: formatCurrency(totalPayouts),
      icon: ArrowUpRight,
      color: 'blue' as const,
      trend: { value: 15, isPositive: false },
    },
    {
      title: 'Net Profit',
      value: formatCurrency(netProfit),
      icon: Wallet,
      color: 'amber' as const,
      trend: { value: 28, isPositive: true },
    },
  ];

  const transactionColumns = [
    {
      key: 'id',
      header: 'Transaction ID',
      width: '20%',
    },
    {
      key: 'type',
      header: 'Type',
      width: '15%',
      render: (txn: Transaction) => (
        <div className="flex items-center gap-2">
          {txn.type === 'booking' && (
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
          )}
          {txn.type === 'withdrawal' && (
            <ArrowUpRight className="w-4 h-4 text-red-400" />
          )}
          {txn.type === 'commission' && (
            <TrendingUp className="w-4 h-4 text-violet-400" />
          )}
          {txn.type === 'refund' && (
            <ArrowUpRight className="w-4 h-4 text-amber-400" />
          )}
          <span className="text-white capitalize">{txn.type}</span>
        </div>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      width: '35%',
      render: (txn: Transaction) => (
        <span className="text-[#94A3B8] text-sm">{txn.description}</span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      width: '15%',
      render: (txn: Transaction) => (
        <span
          className={cn(
            'font-medium',
            txn.amount > 0 ? 'text-emerald-400' : 'text-red-400'
          )}
        >
          {txn.amount > 0 ? '+' : ''}
          {formatCurrency(txn.amount)}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      width: '15%',
      render: (txn: Transaction) => formatDate(txn.date),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-xl font-semibold text-white">Platform Earnings</h2>
        <p className="text-[#94A3B8] text-sm mt-1">
          Track revenue, commission, and financial performance
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className={cn(
              'relative overflow-hidden rounded-xl p-5',
              'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
              'border border-[#374151]/50'
            )}
          >
            <div
              className={cn(
                'absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-30 blur-3xl',
                stat.color === 'purple' && 'bg-violet-500',
                stat.color === 'green' && 'bg-emerald-500',
                stat.color === 'blue' && 'bg-blue-500',
                stat.color === 'amber' && 'bg-amber-500'
              )}
            />
            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#94A3B8] text-sm">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                  {stat.trend && (
                    <div className="flex items-center gap-1 mt-2">
                      <span
                        className={cn(
                          'text-xs font-medium',
                          stat.trend.isPositive ? 'text-emerald-400' : 'text-red-400'
                        )}
                      >
                        {stat.trend.isPositive ? '+' : ''}{stat.trend.value}%
                      </span>
                      <span className="text-[#64748B] text-xs">from last month</span>
                    </div>
                  )}
                </div>
                <div
                  className={cn(
                    'w-11 h-11 rounded-xl flex items-center justify-center',
                    stat.color === 'purple' && 'bg-violet-500/20 text-violet-400',
                    stat.color === 'green' && 'bg-emerald-500/20 text-emerald-400',
                    stat.color === 'blue' && 'bg-blue-500/20 text-blue-400',
                    stat.color === 'amber' && 'bg-amber-500/20 text-amber-400'
                  )}
                >
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div
          className={cn(
            'lg:col-span-2 rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Monthly Revenue Trend</h3>
          <LineChart data={monthlyRevenueData} height={280} />
        </div>
        <div
          className={cn(
            'rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Revenue Breakdown</h3>
          <PieChart data={revenueBreakdownData} height={250} />
        </div>
      </motion.div>

      {/* Commission Breakdown & Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div
          className={cn(
            'rounded-xl p-5',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <h3 className="text-white font-semibold mb-4">Commission Sources</h3>
          <PieChart data={commissionBreakdownData} height={250} innerRadius={50} />
        </div>
        <div
          className={cn(
            'lg:col-span-2 rounded-xl overflow-hidden',
            'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
            'border border-[#374151]/50'
          )}
        >
          <div className="p-5 border-b border-[#374151]/50">
            <h3 className="text-white font-semibold">Recent Transactions</h3>
          </div>
          <DataTable
            columns={transactionColumns}
            data={transactionData.slice(0, 5)}
            keyExtractor={(txn) => txn.id}
            itemsPerPage={5}
          />
        </div>
      </motion.div>
    </div>
  );
}
