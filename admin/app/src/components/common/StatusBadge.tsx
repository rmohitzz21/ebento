import { cn, getStatusColor } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  children?: React.ReactNode;
  className?: string;
}

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  const displayText = children || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border',
        getStatusColor(status),
        className
      )}
    >
      {displayText}
    </span>
  );
}
