// src/pages/Rate.tsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

type Technician = {
  id: number;
  public_id?: string;
  full_name?: string;
  service?: string;
  exact_location?: string;
  profile_image?: string | null;
  average_rating?: number | null;
  rating_count?: number | null;
};

type RatingResponse = {
  rating?: any;
  technician?: Technician;
};

export default function Rate() {
  const { publicId } = useParams();
  const [tech, setTech] = useState<Technician | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [form, setForm] = useState({
    reviewer_name: '',
    reviewer_email: '',
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    if (!publicId) return;

    const loadTechnician = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/technicians/public/${publicId}/`);
        setTech(response.data);
      } catch (err) {
        setError('Technician not found or link is invalid');
        setTech(null);
      } finally {
        setLoading(false);
      }
    };

    loadTechnician();
  }, [publicId]);

  const submitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tech) return;

    // Basic validation
    if (!form.reviewer_name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!form.reviewer_email.trim() || !/\S+@\S+\.\S+/.test(form.reviewer_email)) {
      setError('Please enter a valid email address');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await api.post<RatingResponse>('/ratings/', {
        ...form,
        technician: tech.id,
      });

      // API should return { rating, technician } per backend update
      const returnedTech = res.data?.technician ?? null;
      const returnedRating = res.data?.rating ?? res.data;

      // Update technician info if server provided it (e.g., new average_rating / rating_count)
      if (returnedTech) {
        // Merge into existing technician state to preserve fields not returned
        setTech((prev) => (prev ? { ...prev, ...returnedTech } : returnedTech));
      }

      // Clear only the comment and keep name/email/rating so user can adjust or re-submit
      setForm((prev) => ({ ...prev, comment: '' }));

      // Show success message and keep user on the page (no redirect)
      setSuccessMessage('Rating submitted — thank you for your feedback!');
      // clear success message after 3.5s
      window.setTimeout(() => setSuccessMessage(null), 3500);
    } catch (err: any) {
      console.error('Rating submission error:', err);
      // Try to surface server error message if present
      const serverMsg =
        err?.response?.data?.detail ||
        (typeof err?.response?.data === 'string' ? err.response.data : null);
      setError(serverMsg || 'Failed to submit rating. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (avg?: number | null) => {
    if (!avg && avg !== 0) return null;
    const rounded = Math.round(avg ?? 0);
    const filled = '★'.repeat(rounded);
    const empty = '☆'.repeat(Math.max(0, 5 - rounded));
    return (
      <div className="flex items-center space-x-2">
        <div className="text-amber-400 text-lg" aria-hidden>
          {filled}
          <span className="text-slate-400">{empty}</span>
        </div>
        <div className="text-sm text-slate-200">({(avg ?? 0).toFixed(1)})</div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600 font-serif text-sm sm:text-base">Loading technician profile...</p>
        </div>
      </div>
    );
  }

  if (!tech) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <svg className="w-12 h-12 sm:w-16 sm:h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 font-serif mb-2">Invalid Rating Link</h3>
          <p className="text-slate-600 mb-4 text-sm sm:text-base">The rating link appears to be invalid or has expired.</p>
          <Link
            to="/market"
            className="inline-flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium text-sm sm:text-base"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Browse Professionals</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3 min-w-0">
              <Link to="/" className="flex items-center space-x-3 min-w-0">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-lg sm:text-xl font-bold font-serif text-slate-900">Verify</h1>
                  <p className="text-slate-600 text-xs">Leave a Rating</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              <Link to="/market" className="text-slate-700 hover:text-slate-900 font-medium transition-colors text-sm lg:text-base">
                Marketplace
              </Link>
              <Link to={`/profile/${tech.id}`} className="text-slate-700 hover:text-slate-900 font-medium transition-colors text-sm lg:text-base">
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Success message */}
        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-emerald-900 mb-1">{successMessage}</h3>
                <p className="text-emerald-700 text-xs sm:text-sm">Your feedback was recorded and the profile rating has been updated.</p>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <svg className="h-5 w-5 sm:h-6 sm:w-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-700 text-xs sm:text-sm font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Rating card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0">
                {tech.profile_image ? (
                  <img src={tech.profile_image} alt={tech.full_name} className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-bold font-serif mb-2">Rate {tech.full_name}</h2>
                <div className="flex items-center space-x-4 text-slate-300">
                  <span className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    </svg>
                    <span>{tech.service}</span>
                  </span>

                  {/* dynamic stars (updated after submit if server returned updated technician) */}
                  <div>
                    {renderStars(tech.average_rating)}
                    {typeof tech.rating_count === 'number' && (
                      <div className="text-xs text-slate-300 mt-1">{tech.rating_count} review{tech.rating_count === 1 ? '' : 's'}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 md:p-8">
            <form onSubmit={submitRating} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-3 sm:mb-4">
                  How would you rate your experience? <br />
                  Click on a star to set rating
                </label>
                <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setForm({ ...form, rating: star })}
                      className="text-2xl sm:text-3xl md:text-4xl transition-transform duration-200 hover:scale-110 focus:scale-110"
                      aria-label={`Set ${star} star`}
                    >
                      {star <= form.rating ? <span className="text-amber-500">★</span> : <span className="text-slate-300">☆</span>}
                    </button>
                  ))}
                  <span className="ml-2 sm:ml-4 text-sm sm:text-lg font-semibold text-slate-700">
                    {form.rating} {form.rating === 1 ? 'star' : 'stars'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 sm:mb-2">Your Name *</label>
                  <input
                    type="text"
                    value={form.reviewer_name}
                    onChange={e => setForm({ ...form, reviewer_name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 sm:mb-2">Your Email *</label>
                  <input
                    type="email"
                    value={form.reviewer_email}
                    onChange={e => setForm({ ...form, reviewer_email: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm sm:text-base"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5 sm:mb-2">Your Review (Optional)</label>
                <textarea
                  value={form.comment}
                  onChange={e => setForm({ ...form, comment: e.target.value })}
                  rows={5}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none text-sm sm:text-base"
                  placeholder="Share details about your experience with this professional..."
                />
                <div className="text-xs sm:text-sm text-slate-500 mt-1.5 sm:mt-2">{form.comment.length}/500 characters</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-200">
                <Link
                  to={`/profile/${tech.id}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Cancel</span>
                </Link>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-200 font-medium shadow-sm hover:shadow-md text-sm sm:text-base"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Submit Rating</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-200">
              <p className="text-xs sm:text-xs text-slate-500 text-center leading-relaxed">
                Your rating helps maintain quality standards on our platform.
                Your email will not be shared publicly and is only used for verification purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
