import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Flag, Trash2, Eye, AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { FilterBar } from '@/components/common/FilterBar';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { reviews as allReviews } from '@/data';
import type { Review } from '@/types';
import { cn, formatDate, truncateText } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const ratingOptions = [
  { value: 'all', label: 'All Ratings' },
  { value: '5', label: '5 Stars' },
  { value: '4', label: '4 Stars' },
  { value: '3', label: '3 Stars' },
  { value: '2', label: '2 Stars' },
  { value: '1', label: '1 Star' },
];

export function Reviews() {
  const { addNotification } = useApp();
  const [reviews, setReviews] = useState<Review[]>(allReviews);
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<{
    isOpen: boolean;
    reviewId: string;
  } | null>(null);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        searchQuery === '' ||
        review.reviewerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRating =
        ratingFilter === 'all' || review.rating === parseInt(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [reviews, searchQuery, ratingFilter]);

  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const flaggedCount = reviews.filter((r) => r.isFlagged).length;

  const handleFlag = (review: Review) => {
    setReviews(
      reviews.map((r) =>
        r.id === review.id ? { ...r, isFlagged: !r.isFlagged } : r
      )
    );

    addNotification({
      title: review.isFlagged ? 'Review Unflagged' : 'Review Flagged',
      message: `The review has been ${review.isFlagged ? 'unflagged' : 'flagged'}.`,
      type: 'info',
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) return;

    const review = reviews.find((r) => r.id === confirmDelete.reviewId);
    setReviews(reviews.filter((r) => r.id !== confirmDelete.reviewId));
    setConfirmDelete(null);

    if (review) {
      addNotification({
        title: 'Review Deleted',
        message: `Review from ${review.reviewerName} has been deleted.`,
        type: 'warning',
      });
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'w-4 h-4',
              i < rating ? 'text-amber-400 fill-amber-400' : 'text-[#374151]'
            )}
          />
        ))}
      </div>
    );
  };

  const columns = [
    {
      key: 'reviewerName',
      header: 'Reviewer',
      width: '15%',
    },
    {
      key: 'vendorName',
      header: 'Vendor',
      width: '15%',
    },
    {
      key: 'rating',
      header: 'Rating',
      width: '12%',
      render: (review: Review) => renderStars(review.rating),
    },
    {
      key: 'comment',
      header: 'Review',
      width: '35%',
      render: (review: Review) => (
        <span className="text-[#94A3B8] text-sm">
          {truncateText(review.comment, 60)}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      width: '12%',
      render: (review: Review) => formatDate(review.date),
    },
    {
      key: 'isFlagged',
      header: 'Status',
      width: '10%',
      render: (review: Review) =>
        review.isFlagged ? (
          <StatusBadge status="suspended">Flagged</StatusBadge>
        ) : (
          <span className="text-[#64748B] text-sm">-</span>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: (review: Review) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedReview(review);
              setShowDetailModal(true);
            }}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-violet-400 hover:bg-violet-500/10 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleFlag(review);
            }}
            className={cn(
              'p-1.5 rounded-lg transition-colors',
              review.isFlagged
                ? 'text-amber-400 bg-amber-500/10'
                : 'text-[#94A3B8] hover:text-amber-400 hover:bg-amber-500/10'
            )}
          >
            <Flag className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setConfirmDelete({ isOpen: true, reviewId: review.id });
            }}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-white">Reviews & Ratings</h2>
          <p className="text-[#94A3B8] text-sm mt-1">
            Monitor and manage customer reviews
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-1 justify-end">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="text-white font-medium text-lg">
                {averageRating.toFixed(1)}
              </span>
            </div>
            <p className="text-[#94A3B8] text-xs">Average Rating</p>
          </div>
          <div className="text-right">
            <p className="text-white font-medium text-lg">{reviews.length}</p>
            <p className="text-[#94A3B8] text-xs">Total Reviews</p>
          </div>
        </div>
      </motion.div>

      {/* Flagged Alert */}
      {flaggedCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            'p-4 rounded-xl flex items-center gap-3',
            'bg-amber-500/10 border border-amber-500/30'
          )}
        >
          <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <p className="text-amber-400 text-sm">
            You have <strong>{flaggedCount}</strong> flagged reviews that require attention.
          </p>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <Input
            type="text"
            placeholder="Search reviews..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'pl-10 pr-4 py-2',
              'bg-[#1A1D26] border-[#374151]',
              'text-white placeholder:text-[#64748B]',
              'focus:border-violet-500 focus:ring-violet-500/20',
              'rounded-xl'
            )}
          />
        </div>
        <FilterBar
          filters={[
            {
              key: 'rating',
              label: 'Rating',
              type: 'select',
              options: ratingOptions,
            },
          ]}
          onFilterChange={(filters) => {
            setRatingFilter(filters.rating || 'all');
          }}
        />
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {filteredReviews.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No reviews found"
            description="Try adjusting your search or filter criteria"
          />
        ) : (
          <DataTable
            columns={columns}
            data={filteredReviews}
            keyExtractor={(review) => review.id}
            onRowClick={(review) => {
              setSelectedReview(review);
              setShowDetailModal(true);
            }}
          />
        )}
      </motion.div>

      {/* Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent
          className={cn(
            'bg-[#1A1D26] border-[#374151] text-white max-w-lg'
          )}
        >
          {selectedReview && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold">
                  Review Details
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Rating */}
                <div className="flex items-center gap-3">
                  {renderStars(selectedReview.rating)}
                  <span className="text-white font-medium">
                    {selectedReview.rating}/5
                  </span>
                </div>

                {/* Users */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#252A3A]/50">
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Reviewer</p>
                    <p className="text-white font-medium">
                      {selectedReview.reviewerName}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#94A3B8] text-xs mb-1">Vendor</p>
                    <p className="text-white font-medium">
                      {selectedReview.vendorName}
                    </p>
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <p className="text-[#94A3B8] text-xs mb-2">Review</p>
                  <p className="text-white leading-relaxed">
                    {selectedReview.comment}
                  </p>
                </div>

                {/* Date & Status */}
                <div className="flex items-center justify-between pt-4 border-t border-[#374151]">
                  <span className="text-[#64748B] text-sm">
                    {formatDate(selectedReview.date)}
                  </span>
                  {selectedReview.isFlagged && (
                    <StatusBadge status="suspended">Flagged</StatusBadge>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button
                    onClick={() => handleFlag(selectedReview)}
                    variant="outline"
                    className={cn(
                      'flex-1',
                      selectedReview.isFlagged
                        ? 'border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10'
                        : 'border-amber-500/50 text-amber-400 hover:bg-amber-500/10'
                    )}
                  >
                    <Flag className="w-4 h-4 mr-2" />
                    {selectedReview.isFlagged ? 'Unflag Review' : 'Flag Review'}
                  </Button>
                  <Button
                    onClick={() => {
                      setShowDetailModal(false);
                      setConfirmDelete({
                        isOpen: true,
                        reviewId: selectedReview.id,
                      });
                    }}
                    variant="outline"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm Delete */}
      {confirmDelete && (
        <ConfirmDialog
          isOpen={confirmDelete.isOpen}
          onClose={() => setConfirmDelete(null)}
          onConfirm={handleDelete}
          title="Delete Review"
          description="Are you sure you want to delete this review? This action cannot be undone."
          confirmText="Delete"
          confirmVariant="destructive"
        />
      )}
    </div>
  );
}
