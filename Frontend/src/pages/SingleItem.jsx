import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import { useCart } from "../context/CartContext";
import {
  FaStar,
  FaClock,
  FaUtensils,
  FaArrowLeft,
  FaShoppingCart,
  FaTag,
  FaFire,
  FaLeaf,
  FaCheckCircle,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import ReviewModal from "../components/ReviewModal";
import {
  successToast,
  errorToast,
  warningToast,
} from "../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const SingleItem = () => {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const { getToken, isSignedIn, user } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [userHasReviewed, setUserHasReviewed] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://flavourhub-t6ko.onrender.com/api/menu/${id}`,
        );
        const data = await res.json();
        setItem(data.data);
      } catch (error) {
        errorToast("Failed to load item details");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
    fetchReviews();
    if (isSignedIn) {
      checkUserReview();
    }
  }, [id, isSignedIn]);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API_URL}/reviews/menu-item/${id}`);
      setReviews(response.data.data || []);
      setAverageRating(response.data.averageRating || 0);
      const reviewCount =
        response.data.totalReviews || response.data.data?.length || 0;
      setTotalReviews(reviewCount);
    } catch (error) {
      setReviews([]);
      setAverageRating(0);
      setTotalReviews(0);
    }
  };

  const checkUserReview = async () => {
    try {
      const token = await getToken();
      const response = await axios.get(`${API_URL}/reviews/check/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserHasReviewed(response.data.hasReviewed);
    } catch (error) {
      console.error("Error checking user review:", error);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };
const handleAddToCart = () => {
  addToCart(item, quantity);

  setAddedToCart(true);
  successToast(`${item.name} added to cart!`);

  setTimeout(() => setAddedToCart(false), 2000);
};
 const handleBuyNow = () => {
   addToCart(item, quantity);
   navigate("/cart");
 };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-amber-500"></div>
        <p className="mt-6 text-gray-600 font-medium">
          Loading delicious details...
        </p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Item Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The dish you're looking for doesn't exist.
          </p>
          <Link
            to="/menu"
            className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
          >
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const images = [
    item.image,
    item.image?.replace("w=500", "w=800"),
    item.image?.replace("w=500", "w=1024"),
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 mt-12 to-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-500 transition group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition" />
            <span>Back to Menu</span>
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/" className="hover:text-amber-500">
              Home
            </Link>
            <span>/</span>
            <Link to="/menu" className="hover:text-amber-500">
              Menu
            </Link>
            <span>/</span>
            <span className="text-amber-500">{item.name}</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden bg-gray-100 shadow-xl">
                <img
                  src={images[activeImage]}
                  alt={item.name}
                  className="w-full h-96 object-cover hover:scale-105 transition duration-700"
                />
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <FaFire className="text-xs" />
                    Popular
                  </div>
                )}
                {!item.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-3 mt-4">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                        activeImage === idx
                          ? "border-amber-500 shadow-md"
                          : "border-gray-200 hover:border-amber-300"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${item.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium">
                <FaUtensils className="text-xs" />
                {item.category?.charAt(0).toUpperCase() +
                  item.category?.slice(1)}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                {item.name}
              </h1>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`text-sm ${i < Math.round(averageRating || item?.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">
                  ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
                </span>
                {isSignedIn && !userHasReviewed && (
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="ml-2 px-3 py-1 text-xs border border-amber-500 text-amber-500 rounded-lg hover:bg-amber-500 hover:text-white transition"
                  >
                    Write a Review
                  </button>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed text-lg">
                {item.description}
              </p>

              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <FaClock className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Prep Time</p>
                    <p className="font-semibold text-gray-800">
                      {item.prepTime || "15-20 min"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <FaTag className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Category</p>
                    <p className="font-semibold text-gray-800 capitalize">
                      {item.category}
                    </p>
                  </div>
                </div>
              </div>

              {item.dietary && item.dietary.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.dietary.includes("halal") && (
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      <FaCheckCircle className="text-xs" /> Halal
                    </span>
                  )}
                  {item.dietary.includes("vegetarian") && (
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      <FaLeaf className="text-xs" /> Vegetarian
                    </span>
                  )}
                </div>
              )}

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-amber-500">
                    PKR {item.price}
                  </span>
                  <span className="text-gray-400 line-through">
                    PKR {(item.price * 1.2).toFixed(2)}
                  </span>
                  <span className="text-green-600 text-sm font-medium ml-2">
                    20% OFF
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Inclusive of all taxes
                </p>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-gray-700 font-medium">Quantity:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange("decrease")}
                    className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-amber-500 hover:text-white transition flex items-center justify-center text-xl font-bold"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold text-gray-800 w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange("increase")}
                    className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-amber-500 hover:text-white transition flex items-center justify-center text-xl font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!item.inStock}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-amber-500 text-amber-500 rounded-xl font-semibold hover:bg-amber-500 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <FaShoppingCart />
                  {addedToCart ? "Added to Cart!" : "Add to Cart"}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={!item.inStock}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Buy Now
                </button>
              </div>

              {addedToCart && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-green-50 border border-green-500 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2"
                >
                  <FaCheckCircle />
                  Item added to cart successfully!
                </motion.div>
              )}

              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-500 mb-3">Share this dish:</p>
                <div className="flex gap-3">
                  <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition">
                    <FaFacebook />
                  </button>
                  <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-sky-500 hover:text-white transition">
                    <FaTwitter />
                  </button>
                  <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-green-500 hover:text-white transition">
                    <FaWhatsapp />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Customer Reviews ({totalReviews})
          </h3>
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-gray-500">
                No reviews yet. Be the first to review!
              </p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="font-semibold text-gray-900">
                        {review.userName}
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`text-sm ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        menuItemId={id}
        menuItemName={item?.name}
        onReviewSubmitted={() => {
          fetchReviews();
          checkUserReview();
        }}
      />
    </div>
  );
};

export default SingleItem;