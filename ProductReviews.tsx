import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  // Load reviews from localStorage on mount
  useEffect(() => {
    const storedReviews = localStorage.getItem(`reviews_${productId}`);
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      // Add a mock review for demonstration if empty
      const initialMock: Review[] = [
        {
          id: 'mock-1',
          productId,
          name: 'Verified Buyer',
          rating: 5,
          comment: 'Absolutely stunning quality. The packaging was premium and the product exceeded my expectations. Highly recommended!',
          date: new Date().toISOString(),
        }
      ];
      setReviews(initialMock);
      localStorage.setItem(`reviews_${productId}`, JSON.stringify(initialMock));
    }
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      productId,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(updatedReviews));

    // Reset form and go to first page
    setName('');
    setComment('');
    setRating(5);
    setHoveredRating(0);
    setCurrentPage(1);
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const REVIEWS_PER_PAGE = 5;
  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);
  const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE;
  const currentReviews = reviews.slice(startIndex, startIndex + REVIEWS_PER_PAGE);

  return (
    <div className="mt-24 pt-16 border-t border-[#262626]">
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Reviews List Section */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-serif text-white">Customer Reviews</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-gold text-gold" />
                <span className="text-xl font-semibold text-white">{averageRating}</span>
              </div>
              <span className="text-gray-400 text-sm">({reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'})</span>
            </div>
          </div>

          <div className="space-y-6">
            {reviews.length === 0 ? (
              <p className="text-gray-400 italic">No reviews yet. Be the first to review this product!</p>
            ) : (
              currentReviews.map((review) => (
                <div key={review.id} className="bg-[#141414] border border-[#262626] p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-white font-serif text-lg">{review.name}</h4>
                      <p className="text-gray-500 text-xs mt-1">
                        {new Date(review.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${star <= review.rating ? 'fill-gold text-gold' : 'text-gray-600'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-sm">{review.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center mt-8 pt-8 border-t border-[#262626]">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-6 py-2 border border-[#262626] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#262626] transition-colors uppercase tracking-widest text-xs"
              >
                Previous
              </button>
              <span className="text-gray-400 text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-6 py-2 border border-[#262626] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#262626] transition-colors uppercase tracking-widest text-xs"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Write a Review Form */}
        <div className="md:w-1/3 shrink-0">
          <div className="bg-[#141414] border border-[#262626] p-8 sticky top-28">
            <h3 className="text-xl font-serif text-white mb-6">Write a Review</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className="focus:outline-none transition-transform hover:scale-110"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= (hoveredRating || rating) ? 'fill-gold text-gold' : 'text-gray-600'
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="reviewerName" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  id="reviewerName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="reviewComment" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Review</label>
                <textarea
                  id="reviewComment"
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Share your experience..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
