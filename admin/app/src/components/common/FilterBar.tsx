import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'date' | 'search';
  options?: { value: string; label: string }[];
}

interface FilterBarProps {
  filters: FilterConfig[];
  onFilterChange: (filters: Record<string, string>) => void;
  onSearch?: (query: string) => void;
  searchPlaceholder?: string;
  className?: string;
}

export function FilterBar({
  filters,
  onFilterChange,
  onSearch,
  searchPlaceholder = 'Search...',
  className,
}: FilterBarProps) {
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = (key: string, value: string) => {
    const newValues = { ...filterValues, [key]: value };
    if (value === 'all') {
      delete newValues[key];
    }
    setFilterValues(newValues);
    onFilterChange(newValues);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const clearFilters = () => {
    setFilterValues({});
    setSearchQuery('');
    onFilterChange({});
    onSearch?.('');
  };

  const hasActiveFilters =
    Object.keys(filterValues).length > 0 || searchQuery;

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {/* Search */}
      {onSearch && (
        <form onSubmit={handleSearch} className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <Input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'pl-10 pr-10 py-2',
              'bg-[#1A1D26] border-[#374151]',
              'text-white placeholder:text-[#64748B]',
              'focus:border-violet-500 focus:ring-violet-500/20',
              'rounded-xl'
            )}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSearch?.('');
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-[#64748B]" />
        {filters.map((filter) => (
          <Select
            key={filter.key}
            value={filterValues[filter.key] || 'all'}
            onValueChange={(value) => handleFilterChange(filter.key, value)}
          >
            <SelectTrigger
              className={cn(
                'w-[140px] bg-[#1A1D26] border-[#374151]',
                'text-white text-sm',
                'focus:ring-violet-500/20 focus:border-violet-500',
                'rounded-xl'
              )}
            >
              <SelectValue placeholder={filter.label} />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1D26] border-[#374151]">
              <SelectItem value="all" className="text-white hover:bg-[#252A3A]">
                {filter.label}
              </SelectItem>
              {filter.options?.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-white hover:bg-[#252A3A]"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-[#94A3B8] hover:text-white hover:bg-[#252A3A]"
        >
          <X className="w-4 h-4 mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
}
