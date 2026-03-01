import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  Clock,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Wallet
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui-custom/Badge';
import { EarningsBarChart } from '@/components/charts/EarningsBarChart';
import { earningsSummary, revenueData, transactions } from '@/data/transactions';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function Earnings() {
  const [timeRange, setTimeRange] = useState<'6m' | '1y' | 'all'>('6m');

  const stats = [
    {
      title: 'Total Earnings',
      value: earningsSummary.totalEarnings,
      icon: DollarSign,
      change: 12,
      iconBgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      title: 'This Month',
      value: earningsSummary.thisMonth,
      icon: TrendingUp,
      change: 8,
      iconBgColor: 'bg-[#F3F0FF]',
      iconColor: 'text-[#6E56F8]'
    },
    {
      title: 'Pending Payout',
      value: earningsSummary.pendingPayout,
      icon: Clock,
      iconBgColor: 'bg-amber-50',
      iconColor: 'text-amber-600'
    },
    {
      title: 'Next Payout',
      value: earningsSummary.nextPayoutDate,
      icon: Calendar,
      isDate: true,
      iconBgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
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
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">Earnings</h1>
          <p className="text-[#6B6B82] mt-1">Payouts clear within 2 business days.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Link to="/withdraw">
            <Button className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl gap-2">
              <Wallet className="w-4 h-4" />
              Withdraw
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(27,27,47,0.14)]"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#6B6B82]">{stat.title}</p>
                <p className="text-2xl font-semibold text-[#1B1B2F]">
                  {stat.isDate ? stat.value : formatCurrency(stat.value as number)}
                </p>
                {stat.change && (
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5 text-xs font-medium text-green-600">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>+{stat.change}%</span>
                    </div>
                    <span className="text-xs text-[#6B6B82]">vs last month</span>
                  </div>
                )}
              </div>
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.iconBgColor)}>
                <stat.icon className={cn("w-6 h-6", stat.iconColor)} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <EarningsBarChart data={revenueData} />

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-[28px] shadow-[0_18px_40px_rgba(27,27,47,0.10)] overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-[#E7E7EF]">
          <h3 className="font-semibold text-[#1B1B2F]">Transaction History</h3>
          <div className="flex items-center gap-1 bg-[#F8F8FC] rounded-xl p-1">
            {(['6m', '1y', 'all'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  timeRange === range
                    ? "bg-white text-[#6E56F8] shadow-sm"
                    : "text-[#6B6B82] hover:text-[#1B1B2F]"
                )}
              >
                {range === '6m' ? '6 Months' : range === '1y' ? '1 Year' : 'All Time'}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E7E7EF]">
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Transaction ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Date</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Service</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Type</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Amount</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-[#6B6B82]">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.04 }}
                  className="border-b border-[#E7E7EF] last:border-0 hover:bg-[#F8F8FC] transition-colors"
                >
                  <td className="py-4 px-6">
                    <span className="font-medium text-[#1B1B2F]">{transaction.id}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-[#6B6B82]">
                      {new Date(transaction.date).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-[#1B1B2F]">{transaction.serviceName}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {transaction.type === 'earning' ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-500" />
                      )}
                      <span className={cn(
                        "capitalize",
                        transaction.type === 'earning' ? "text-green-600" : "text-red-500"
                      )}>
                        {transaction.type}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "font-medium",
                      transaction.type === 'earning' ? "text-green-600" : "text-red-500"
                    )}>
                      {transaction.type === 'earning' ? '+' : '-'}
                      {formatCurrency(Math.abs(transaction.amount))}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <Badge
                      variant={
                        transaction.status === 'completed' ? 'success' :
                        transaction.status === 'pending' ? 'warning' : 'error'
                      }
                      size="sm"
                    >
                      {transaction.status}
                    </Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
