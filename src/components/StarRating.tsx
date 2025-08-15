'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
}

export default function StarRating({ rating, totalStars = 5, className }: StarRatingProps) {
  return (
    <div className={cn('flex items-center', className)}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <Star
            key={index}
            className={cn(
              'h-5 w-5',
              rating >= starValue
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300'
            )}
          />
        );
      })}
    </div>
  );
}
