import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
  isCurrency?: boolean;
  delay?: number;
  isLoading?: boolean;
}

export function StatCard({
  title,
  value,
  prefix = '',
  suffix = '',
  change,
  changeLabel = 'vs last month',
  icon: Icon,
  iconBgColor = 'bg-[#F3F0FF]',
  iconColor = 'text-[#6E56F8]',
  isCurrency = false,
  delay = 0,
  isLoading = false
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isLoading || hasAnimated.current) return;
    
    const timer = setTimeout(() => {
      hasAnimated.current = true;
      const duration = 800;
      const steps = 30;
      const increment = value / steps;
      let current = 0;
      
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(interval);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay, isLoading]);

  const formatValue = (val: number) => {
    if (isCurrency) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(val);
    }
    return new Intl.NumberFormat('en-US').format(val);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <div className="h-4 w-24 bg-[#E7E7EF] rounded animate-pulse" />
            <div className="h-8 w-32 bg-[#E7E7EF] rounded animate-pulse" />
            <div className="h-4 w-28 bg-[#E7E7EF] rounded animate-pulse" />
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#E7E7EF] animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay / 1000, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(27,27,47,0.14)]"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#6B6B82]">{title}</p>
          <p className="text-2xl font-semibold text-[#1B1B2F]">
            {prefix}{formatValue(displayValue)}{suffix}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <div className={cn(
                "flex items-center gap-0.5 text-xs font-medium",
                change >= 0 ? "text-green-600" : "text-red-500"
              )}>
                {change >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                <span>{change >= 0 ? '+' : ''}{change}%</span>
              </div>
              <span className="text-xs text-[#6B6B82]">{changeLabel}</span>
            </div>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", iconBgColor)}>
          <Icon className={cn("w-6 h-6", iconColor)} />
        </div>
      </div>
    </motion.div>
  );
}
