import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useTurf } from '../context/TurfContext';
import { Star, CheckCircle, MessageSquarePlus, ThumbsUp, X } from 'lucide-react';

export const ReviewsSection = () => {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useTurf();
  const [reviewsList, setReviewsList] = useState([]);
  const [filterSport, setFilterSport] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Review Form
  const [userName, setUserName] = useState(user?.name || '');
  const [rating, setRating] = useState(5);
  const [sportType, setSportType] = useState('cricket');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await api.get('/reviews');
      if (res.data?.reviews) {
        setReviewsList(res.data.reviews);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const filtered = filterSport === 'all'
    ? reviewsList
    : reviewsList.filter((r) => r.sportType === filterSport);

  const handleOpenReviewModal = () => {
    if (!user) {
      showToast('Please sign in to post a verified player review', 'info');
      openAuthModal('login');
      return;
    }
    setUserName(user.name);
    setIsModalOpen(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await api.post('/reviews', {
        userName: userName || user.name,
        rating,
        sportType,
        comment,
      });
      showToast('Review submitted successfully!', 'success');
      setIsModalOpen(false);
      setComment('');
      fetchReviews();
    } catch (err) {
      showToast('Failed to post review. Try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-20 bg-[#FAFAFA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
              Verified Player Feedback
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 tracking-tight mt-2">
              RATED 4.9/5 BY BENGALURU’S TOP SQUADS
            </h2>
            <p className="text-neutral-600 text-sm mt-1">
              Read real reviews from cricketers, footballers, and corporate tournament leads.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenReviewModal}
              className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4 text-emerald-400" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Stars and verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    Verified
                  </span>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed italic mb-4">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-neutral-900">
                    {rev.userName}
                  </h4>
                  <p className="text-[11px] text-neutral-500">{rev.userRole || 'Player'} • {rev.sportType === 'cricket' ? '🏏 Cricket' : '⚽ Football'}</p>
                </div>

                <span className="text-[10px] text-neutral-400 font-semibold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-neutral-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-black text-lg text-neutral-900">
                Share Your Match Experience
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-neutral-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 block mb-1">Sport Played</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSportType('cricket')}
                    className={`py-2 rounded-xl font-bold ${sportType === 'cricket' ? 'bg-neutral-900 text-white' : 'bg-neutral-100'}`}
                  >
                    🏏 Cricket
                  </button>
                  <button
                    type="button"
                    onClick={() => setSportType('football')}
                    className={`py-2 rounded-xl font-bold ${sportType === 'football' ? 'bg-neutral-900 text-white' : 'bg-neutral-100'}`}
                  >
                    ⚽ Football
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold text-neutral-700 block mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className="p-1 hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${s <= rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-300'}`}
                      />
                    </button>
                  ))}
                  <span className="font-bold ml-2 text-neutral-800">{rating} of 5 Stars</span>
                </div>
              </div>

              <div>
                <label className="font-semibold text-neutral-700 block mb-1">Your Feedback & Ground Notes</label>
                <textarea
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="How was the turf quality, lighting, and hospitality?"
                  className="w-full px-3 py-2 border rounded-xl"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl"
              >
                {isSubmitting ? 'Submitting...' : 'Post Verified Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
