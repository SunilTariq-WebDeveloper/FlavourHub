import React, { useState, useEffect } from "react";
import {
  FaStar,
  FaQuoteLeft,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Rizwan Ahmed",
      role: "Food Critic - Daily Pakistan",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      content:
        "FlavourHub has truly mastered the art of Pakistani cuisine. Their Chicken Biryani is the best I've tasted in Lahore. The aromatic spices and tender meat create an unforgettable experience.",
      rating: 5,
      location: "Lahore",
    },
    {
      id: 2,
      name: "Hina Tariq",
      role: "Food Blogger - Taste of Pakistan",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      content:
        "As a food blogger, I've tried many restaurants, but FlavourHub stands out. Their authentic Karahi and freshly made Naan bring back childhood memories of home-cooked meals.",
      rating: 5,
      location: "Islamabad",
    },
    {
      id: 3,
      name: "Usman Chaudhry",
      role: "Regular Customer",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      content:
        "The best part about FlavourHub is their consistency. Whether it's their Seekh Kababs or their famous Haleem, every dish is packed with authentic Pakistani flavors.",
      rating: 5,
      location: "Karachi",
    },
    {
      id: 4,
      name: "Mahira Khan",
      role: "Celebrity Chef",
      image: "https://randomuser.me/api/portraits/women/89.jpg",
      content:
        "I'm impressed by their dedication to traditional recipes. The attention to detail and use of authentic Pakistani spices makes FlavourHub a must-visit for anyone who loves desi food.",
      rating: 5,
      location: "Multan",
    },
    {
      id: 5,
      name: "Bilal Akhtar",
      role: "Restaurant Critic",
      image: "https://randomuser.me/api/portraits/men/91.jpg",
      content:
        "Finally, a restaurant that delivers true Pakistani taste! Their Nihari and freshly baked Tandoori Roti are exceptional. The hospitality matches the food quality - top notch!",
      rating: 5,
      location: "Rawalpindi",
    },
    {
      id: 6,
      name: "Sadia Noor",
      role: "Home Chef",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      content:
        "As someone who loves cooking at home, I'm very particular about restaurant food. FlavourHub exceeded my expectations. Their Daal Makhani and Garlic Naan are heavenly!",
      rating: 5,
      location: "Faisalabad",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider bg-amber-100 px-4 py-1 rounded-full inline-block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            What Our <span className="text-amber-500">Customers</span> Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers
            across Pakistan
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-amber-500 hover:text-white transition z-10 hidden md:block"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-amber-500 hover:text-white transition z-10 hidden md:block"
            aria-label="Next testimonial"
          >
            <FaChevronRight />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mx-0 md:mx-12 border border-amber-100">
            <FaQuoteLeft className="text-5xl text-amber-500 mb-6 opacity-30" />

            <div className="flex flex-col md:flex-row items-center gap-10">
              {/* Customer Image */}
              <div className="md:w-1/3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full blur-md opacity-50"></div>
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-amber-500 shadow-xl relative z-10"
                  />
                </div>
              </div>

              {/* Customer Review */}
              <div className="md:w-2/3 text-center md:text-left">
                {/* Star Rating */}
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xl" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 text-base md:text-lg mb-6 leading-relaxed italic">
                  "{testimonials[currentIndex].content}"
                </p>

                {/* Customer Name & Role */}
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-amber-600 font-semibold">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    📍 {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 ${
                  index === currentIndex
                    ? "w-10 h-2 bg-amber-500 rounded-full"
                    : "w-2 h-2 bg-gray-300 rounded-full hover:bg-amber-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Rating Summary */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <div className="flex justify-center items-center gap-2 mb-3">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-2xl" />
            ))}
          </div>
          <p className="text-gray-700 font-semibold text-lg">
            Rated 5.0 by over 10,000+ happy customers across Pakistan
          </p>
          <p className="text-gray-500 text-sm mt-2">
            ⭐⭐⭐⭐⭐ Google Rating | 🏆 Best Pakistani Restaurant 2024
          </p>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>🏆 Award Winning</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>⭐ 5 Star Rating</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>🍽️ 100% Halal</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>🇵🇰 Authentic Pakistani</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
