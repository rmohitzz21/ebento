import {
  AreaChart as ReAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';

interface AreaChartProps {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
  className?: string;
  showGrid?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function AreaChart({
  data,
  color = '#8B5CF6',
  height = 300,
  className,
  showGrid = true,
  gradientFrom = '#8B5CF6',
  gradientTo = '#6366F1',
}: AreaChartProps) {
  return (
    <div className={cn('w-full', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <ReAreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`areaGradient-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={gradientFrom} stopOpacity={0.4} />
              <stop offset="95%" stopColor={gradientTo} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#374151"
              vertical={false}
            />
          )}
          <XAxis
            dataKey="name"
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: '#374151' }}
          />
          <YAxis
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: '#374151' }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-[#1A1D26] border border-[#374151] rounded-lg p-3 shadow-xl">
                    <p className="text-[#94A3B8] text-xs mb-1">{label}</p>
                    <p className="text-white font-semibold">
                      {payload[0].value?.toLocaleString()}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#areaGradient-${color.replace('#', '')})`}
          />
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  );
}
