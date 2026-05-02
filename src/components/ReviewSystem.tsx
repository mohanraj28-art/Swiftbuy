'use client';

import { addReview } from '@/app/customer/actions';
import { Star, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

export default function ReviewSystem({ productId, currentReviews }: { productId: string, currentReviews: any[] }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addReview(productId, rating, comment);
      setComment('');
      setRating(5);
      alert('Review submitted!');
    } catch (err) {
      alert('Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-black text-gray-900 flex items-center gap-2 mb-6">
          <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
          Customer Reviews
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4 mb-10 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Share your experience</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                type="button" 
                onClick={() => setRating(star)}
                className={`transition-all ${rating >= star ? 'text-amber-500 scale-110' : 'text-gray-300'}`}
              >
                <Star className={`w-6 h-6 ${rating >= star ? 'fill-amber-500' : ''}`} />
              </button>
            ))}
          </div>
          <textarea 
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What did you think of this product?"
            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            rows={3}
          />
          <button 
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            {loading ? 'Submitting...' : 'Post Review'}
          </button>
        </form>

        <div className="space-y-6">
          {currentReviews.length === 0 ? (
            <p className="text-center text-gray-400 italic py-4">No reviews yet. Be the first to rate this!</p>
          ) : (
            currentReviews.map((review) => (
              <div key={review.id} className="group border-b border-gray-50 pb-6 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-[10px]">
                      {review.user.email.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-bold text-gray-900">{review.user.name || review.user.email.split('@')[0]}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3 h-3 ${review.rating >= s ? 'text-amber-500 fill-amber-500' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 ml-10 leading-relaxed">{review.comment}</p>
                <p className="text-[10px] text-gray-400 ml-10 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
