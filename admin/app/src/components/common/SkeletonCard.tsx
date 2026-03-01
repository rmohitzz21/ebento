import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface SkeletonCardProps {
  className?: string;
  rows?: number;
}

export function SkeletonCard({ className, rows = 3 }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl p-5',
        'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
        'border border-[#374151]/50',
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <Skeleton className="h-4 w-24 bg-[#374151] mb-2" />
          <Skeleton className="h-8 w-32 bg-[#374151]" />
        </div>
        <Skeleton className="w-11 h-11 rounded-xl bg-[#374151]" />
      </div>
      {rows > 1 && (
        <div className="space-y-2">
          {Array.from({ length: rows - 1 }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-full bg-[#1A1D26]" />
          ))}
        </div>
      )}
    </div>
  );
}
