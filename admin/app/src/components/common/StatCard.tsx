import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: LucideIcon;
  color?: 'purple' | 'blue' | 'green' | 'amber' | 'red' | 'cyan';
  delay?: number;
}

const colorVariants = {
  purple: 'from-violet-500/20 to-violet-600/10 text-violet-400',
  blue: 'from-blue-500/20 to-blue-600/10 text-blue-400',
  green: 'from-emerald-500/20 to-emerald-600/10 text-emerald-400',
  amber: 'from-amber-500/20 to-amber-600/10 text-amber-400',
  red: 'from-red-500/20 to-red-600/10 text-red-400',
  cyan: 'from-cyan-500/20 to-cyan-600/10 text-cyan-400',
};

const iconBgVariants = {
  purple: 'bg-violet-500/20 text-violet-400',
  blue: 'bg-blue-500/20 text-blue-400',
  green: 'bg-emerald-500/20 text-emerald-400',
  amber: 'bg-amber-500/20 text-amber-400',
  red: 'bg-red-500/20 text-red-400',
  cyan: 'bg-cyan-500/20 text-cyan-400',
};

export function StatCard({
  title,
  value,
  trend,
  icon: Icon,
  color = 'purple',
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={cn(
        'relative overflow-hidden rounded-xl p-5',
        'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
        'border border-[#374151]/50',
        'hover:border-[#374151] transition-colors duration-200'
      )}
    >
      {/* Background Glow */}
      <div
        className={cn(
          'absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-30 blur-3xl',
          'bg-gradient-to-br',
          colorVariants[color]
        )}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[#94A3B8] text-sm font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
            {trend && (
              <div className="flex items-center gap-1 mt-2">
                {trend.isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                )}
                <span
                  className={cn(
                    'text-xs font-medium',
                    trend.isPositive ? 'text-emerald-400' : 'text-red-400'
                  )}
                >
                  {trend.isPositive ? '+' : ''}{trend.value}%
                </span>
                <span className="text-[#64748B] text-xs">from last month</span>
              </div>
            )}
          </div>
          <div
            className={cn(
              'w-11 h-11 rounded-xl flex items-center justify-center',
              iconBgVariants[color]
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
