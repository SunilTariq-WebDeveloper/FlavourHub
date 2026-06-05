import React, { useState, useEffect } from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const ReviewModal = ({
  isOpen,
  onClose,
  menuItemId,
  menuItemName,
  onReviewSubmitted,
}) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [existingReview, setExistingReview] = useState(null);
  const { getToken, user } = useAuth();

  useEffect(() => {
    if (isOpen && menuItemId) {
      checkUserReview();
    }
  }, [isOpen, menuItemId]);

  const checkUserReview = async () => {
    try {
      const token = await getToken();
      const response = await axios.get(
        `${API_URL}/reviews/check/${menuItemId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setHasReviewed(response.data.hasReviewed);
      if (response.data.review) {
        setExistingReview(response.data.review);
        setRating(response.data.review.rating);
        setComment(response.data.review.comment);
      }
    } catch (error) {
      console.error("Error checking review:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review comment");
      return;
    }

    setLoading(true);

    try {
      const token = await getToken();
      const userName =
        `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
        user?.emailAddresses?.[0]?.emailAddress?.split("@")[0];

      const response = await axios.post(
        `${API_URL}/reviews`,
        {
          menuItemId,
          rating,
          comment,
          userName,
          userEmail: user?.emailAddresses?.[0]?.emailAddress,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.data.success) {
        alert("Review submitted successfully!");
        onReviewSubmitted();
        onClose();
        resetForm();
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert(error.response?.data?.error || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setRating(0);
    setComment("");
    setHasReviewed(false);
    setExistingReview(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">
            {hasReviewed ? "Your Review" : `Review ${menuItemName}`}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-6">
          {hasReviewed ? (
            <div className="text-center">
              <p className="text-green-600 mb-4">
                You have already reviewed this item!
              </p>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex justify-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`text-2xl ${i < existingReview?.rating ? "text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <p className="text-gray-700">{existingReview?.comment}</p>
                <p className="text-xs text-gray-400 mt-3">
                  Reviewed on{" "}
                  {new Date(existingReview?.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Rating Stars */}
              <div className="mb-6 text-center">
                <label className="block text-gray-700 font-medium mb-3">
                  Your Rating *
                </label>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="focus:outline-none"
                    >
                      <FaStar
                        size={32}
                        className={`transition-all ${(hoverRating || rating) >= star ? "text-yellow-400" : "text-gray-300"}`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {rating === 1 && "Poor"}
                  {rating === 2 && "Fair"}
                  {rating === 3 && "Good"}
                  {rating === 4 && "Very Good"}
                  {rating === 5 && "Excellent!"}
                </p>
              </div>

              {/* Review Comment */}
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Your Review *
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  placeholder="Share your experience with this dish..."
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;