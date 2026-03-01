import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';

interface LineChartProps {
  data: { name: string; value: number }[];
  color?: string;
  height?: number;
  className?: string;
  showGrid?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

export function LineChart({
  data,
  color = '#8B5CF6',
  height = 300,
  className,
  showGrid = true,
  gradientFrom = '#8B5CF6',
  gradientTo = '#6366F1',
}: LineChartProps) {
  return (
    <div className={cn('w-full', className)}>
      <ResponsiveContainer width="100%" height={height}>
        <ReLineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`lineGradient-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={gradientFrom} stopOpacity={0.3} />
              <stop offset="95%" stopColor={gradientTo} stopOpacity={0} />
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
            tickFormatter={(value) =>
              value >= 1000 ? `$${(value / 1000).toFixed(0)}k` : `$${value}`
            }
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-[#1A1D26] border border-[#374151] rounded-lg p-3 shadow-xl">
                    <p className="text-[#94A3B8] text-xs mb-1">{label}</p>
                    <p className="text-white font-semibold">
                      ${payload[0].value?.toLocaleString()}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={{ fill: color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: color, stroke: '#fff', strokeWidth: 2 }}
            fillOpacity={1}
            fill={`url(#lineGradient-${color.replace('#', '')})`}
          />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}
