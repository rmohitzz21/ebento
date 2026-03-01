import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="w-20 h-20 rounded-3xl bg-[#F8F8FC] flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-[#6B6B82]/50" />
      </div>
      <h3 className="text-lg font-semibold text-[#1B1B2F] mb-2">{title}</h3>
      <p className="text-sm text-[#6B6B82] max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button
          onClick={onAction}
          className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl px-6"
        >
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
