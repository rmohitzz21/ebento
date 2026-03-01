import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import type { RevenueData } from '@/types';

interface EarningsBarChartProps {
  data: RevenueData[];
  isLoading?: boolean;
}

export function EarningsBarChart({ data, isLoading = false }: EarningsBarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)] h-[400px]">
        <div className="h-6 w-32 bg-[#E7E7EF] rounded animate-pulse mb-6" />
        <div className="h-[320px] bg-[#F8F8FC] rounded-2xl animate-pulse" />
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-2xl shadow-[0_18px_40px_rgba(27,27,47,0.15)] border border-[#E7E7EF]">
          <p className="font-semibold text-[#1B1B2F] mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-sm text-[#6B6B82]">
              Earnings: <span className="font-medium text-[#6E56F8]">
                ${payload[0].value.toLocaleString()}
              </span>
            </p>
            <p className="text-sm text-[#6B6B82]">
              Bookings: <span className="font-medium text-[#1B1B2F]">
                {payload[0].payload.bookings}
              </span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-[#1B1B2F]">Monthly Earnings</h3>
          <p className="text-sm text-[#6B6B82] mt-1">Revenue from bookings over time</p>
        </div>
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 10, left: 0, bottom: 0 }}
            onMouseMove={(e: any) => {
              if (e.activeTooltipIndex !== undefined) {
                setHoveredIndex(e.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#E7E7EF" 
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B6B82', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B6B82', fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8F8FC' }} />
            <Bar 
              dataKey="revenue" 
              radius={[8, 8, 0, 0]}
              animationDuration={1000}
              animationEasing="ease-out"
            >
              {data.map((_entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={hoveredIndex === index ? '#5a45e0' : '#6E56F8'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
