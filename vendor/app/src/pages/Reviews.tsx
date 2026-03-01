import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  MessageSquare,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { reviews as initialReviews, reviewStats } from '@/data/reviews';
import type { Review } from '@/types';
import { cn } from '@/lib/utils';

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const filteredReviews = filterRating
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const handleReply = (reviewId: string) => {
    if (!replyText.trim()) return;

    setReviews(prev => prev.map(r =>
      r.id === reviewId ? { ...r, reply: replyText.trim() } : r
    ));
    setReplyingTo(null);
    setReplyText('');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "w-4 h-4",
          i < rating ? "fill-amber-400 text-amber-400" : "text-[#E7E7EF]"
        )}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">Reviews</h1>
          <p className="text-[#6B6B82] mt-1">Manage your customer feedback</p>
        </div>
      </motion.div>

      {/* Stats Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Average Rating */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-5xl font-bold text-[#1B1B2F]">{reviewStats.averageRating}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {renderStars(Math.round(reviewStats.averageRating))}
              </div>
              <p className="text-sm text-[#6B6B82] mt-1">{reviewStats.totalReviews} reviews</p>
            </div>
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map(rating => {
                const count = reviewStats.distribution[rating as keyof typeof reviewStats.distribution];
                const percentage = (count / reviewStats.totalReviews) * 100;
                return (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-sm text-[#6B6B82] w-3">{rating}</span>
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-2 bg-[#F8F8FC] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="h-full bg-amber-400 rounded-full"
                      />
                    </div>
                    <span className="text-sm text-[#6B6B82] w-8">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-[#1B1B2F] mb-3">Filter by rating</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterRating(null)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  filterRating === null
                    ? "bg-[#6E56F8] text-white"
                    : "bg-[#F8F8FC] text-[#6B6B82] hover:bg-[#F3F0FF]"
                )}
              >
                All
              </button>
              {[5, 4, 3, 2, 1].map(rating => (
                <button
                  key={rating}
                  onClick={() => setFilterRating(rating)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5",
                    filterRating === rating
                      ? "bg-[#6E56F8] text-white"
                      : "bg-[#F8F8FC] text-[#6B6B82] hover:bg-[#F3F0FF]"
                  )}
                >
                  {rating} <Star className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
            className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
          >
            <div className="flex items-start gap-4">
              <img
                src={review.clientAvatar}
                alt={review.clientName}
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#1B1B2F]">{review.clientName}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-0.5">
                        {renderStars(review.rating)}
                      </div>
                      <span className="text-xs text-[#6B6B82]">•</span>
                      <span className="text-sm text-[#6B6B82]">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm text-[#6E56F8] bg-[#F3F0FF] px-3 py-1 rounded-full w-fit">
                    {review.serviceName}
                  </span>
                </div>

                <p className="text-[#1B1B2F] mt-3">{review.comment}</p>

                {/* Reply */}
                {review.reply ? (
                  <div className="mt-4 p-4 rounded-xl bg-[#F8F8FC]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-lg bg-[#6E56F8] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">A</span>
                      </div>
                      <span className="text-sm font-medium text-[#1B1B2F]">Your reply</span>
                    </div>
                    <p className="text-sm text-[#6B6B82]">{review.reply}</p>
                  </div>
                ) : replyingTo === review.id ? (
                  <div className="mt-4">
                    <div className="flex gap-3">
                      <Input
                        type="text"
                        placeholder="Write a reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="flex-1 rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20"
                        onKeyDown={(e) => e.key === 'Enter' && handleReply(review.id)}
                      />
                      <Button
                        onClick={() => handleReply(review.id)}
                        disabled={!replyText.trim()}
                        className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => { setReplyingTo(null); setReplyText(''); }}
                        className="rounded-xl"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setReplyingTo(review.id)}
                    className="mt-4 flex items-center gap-2 text-sm text-[#6E56F8] hover:underline"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Reply to this review
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
