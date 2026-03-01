import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple';
  size?: 'sm' | 'md';
  className?: string;
}

const variantStyles = {
  default: 'bg-[#F8F8FC] text-[#6B6B82]',
  success: 'bg-green-50 text-green-600 border-green-100',
  warning: 'bg-amber-50 text-amber-600 border-amber-100',
  error: 'bg-red-50 text-red-500 border-red-100',
  info: 'bg-blue-50 text-blue-600 border-blue-100',
  purple: 'bg-[#F3F0FF] text-[#6E56F8] border-[#E7E7EF]'
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm'
};

export function Badge({ 
  children, 
  variant = 'default', 
  size = 'md',
  className 
}: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center justify-center font-medium rounded-full border transition-colors duration-200',
      variantStyles[variant],
      sizeStyles[size],
      className
    )}>
      {children}
    </span>
  );
}
