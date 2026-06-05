import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import {
  FaCalendar,
  FaClock,
  FaUsers,
  FaPhone,
  FaEnvelope,
  FaUtensils,
  FaChild,
  FaWheelchair,
  FaGlassCheers,
  FaCheckCircle,
  FaHeart,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
} from "../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const Reservations = () => {
  const { getToken, isSignedIn } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "none",
    specialRequests: "",
    seating: "indoor",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = await getToken();

      if (!token) {
        warningToast("Please login to make a reservation");
        setSubmitting(false);
        return;
      }

      await axios.post(`${API_URL}/reservations`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIsSubmitted(true);
      successToast("Reservation request submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        occasion: "none",
        specialRequests: "",
        seating: "indoor",
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      errorToast(error.response?.data?.error || "Error creating reservation");
    } finally {
      setSubmitting(false);
    }
  };

  const timeSlots = [];
  for (let hour = 11; hour <= 22; hour++) {
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    timeSlots.push(`${displayHour}:00 ${period}`);
    if (hour !== 22) {
      timeSlots.push(`${displayHour}:30 ${period}`);
    }
  }

  const occasions = [
    { value: "none", label: "None", icon: FaUtensils },
    { value: "birthday", label: "Birthday", icon: FaGlassCheers },
    { value: "anniversary", label: "Anniversary", icon: FaHeart },
    { value: "date", label: "Date Night", icon: FaHeart },
    { value: "business", label: "Business Dinner", icon: FaUtensils },
    { value: "other", label: "Other", icon: FaUtensils },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <section className="relative bg-amber-500 rounded-b-3xl overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4 py-20 md:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Reserve Your Table
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Book your table for an unforgettable dining experience at
              FlavourHub
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-green-50 border border-green-400 text-green-700 px-4 py-4 rounded-2xl mb-8 flex items-center gap-3"
              >
                <FaCheckCircle className="text-2xl text-green-500" />
                <div>
                  <p className="font-semibold">
                    Reservation Request Submitted!
                  </p>
                  <p className="text-sm">
                    We'll confirm your booking shortly via email or phone.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col lg:flex-row gap-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:w-2/3"
            >
              <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100">
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Reservation Details
                  </h2>
                  <p className="text-gray-500 mt-2">
                    Fill in your information to book a table
                  </p>
                  {!isSignedIn && (
                    <p className="text-amber-600 text-sm mt-2">
                      Please login to make a reservation
                    </p>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="Your Name"
                      />
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="hello@example.com"
                      />
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="+92 300 1234567"
                      />
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Date *
                      </label>
                      <div className="relative">
                        <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Time *
                      </label>
                      <div className="relative">
                        <FaClock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition appearance-none"
                        >
                          <option value="">Select a time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Number of Guests *
                      </label>
                      <div className="relative">
                        <FaUsers className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                          <option value="10+">
                            10+ Guests (Call for arrangements)
                          </option>
                        </select>
                      </div>
                    </motion.div>

                    <motion.div variants={fadeInUp}>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Seating Preference
                      </label>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, seating: "indoor" })
                          }
                          className={`flex-1 py-3 rounded-xl border-2 transition ${
                            formData.seating === "indoor"
                              ? "border-amber-500 bg-amber-50 text-amber-600"
                              : "border-gray-200 text-gray-500 hover:border-amber-300"
                          }`}
                        >
                          Indoor
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, seating: "outdoor" })
                          }
                          className={`flex-1 py-3 rounded-xl border-2 transition ${
                            formData.seating === "outdoor"
                              ? "border-amber-500 bg-amber-50 text-amber-600"
                              : "border-gray-200 text-gray-500 hover:border-amber-300"
                          }`}
                        >
                          Outdoor
                        </button>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div variants={fadeInUp}>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Special Occasion
                    </label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    >
                      {occasions.map((occ) => (
                        <option key={occ.value} value={occ.value}>
                          {occ.label}
                        </option>
                      ))}
                    </select>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none"
                      placeholder="Any dietary restrictions, allergies, or special arrangements?"
                    />
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <button
                      type="submit"
                      disabled={submitting || !isSignedIn}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3.5 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {submitting ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </div>
                      ) : (
                        "Make Reservation"
                      )}
                    </button>
                  </motion.div>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:w-1/3"
            >
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <FaPhone className="text-white/80" />
                    <div>
                      <p className="text-sm text-white/70">Call Us</p>
                      <p className="font-semibold">+92 325 1987313</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-white/80" />
                    <div>
                      <p className="text-sm text-white/70">Email Us</p>
                      <p className="font-semibold">
                        suniltariq08@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaClock className="text-white/80" />
                    <div>
                      <p className="text-sm text-white/70">Opening Hours</p>
                      <p className="font-semibold">Mon-Fri: 11am - 10pm</p>
                      <p className="font-semibold">Sat-Sun: 10am - 11pm</p>
                    </div>
                  </div>
                </div>

                <hr className="border-white/20 my-4" />

                <div className="space-y-3">
                  <h4 className="font-semibold">Why Book With Us?</h4>
                  <div className="flex items-center gap-2 text-sm">
                    <FaCheckCircle className="text-sm" />
                    <span>Best Price Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaCheckCircle className="text-sm" />
                    <span>Free Cancellation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaCheckCircle className="text-sm" />
                    <span>Special Occasion Celebration</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex items-center gap-3">
                  <FaChild className="text-amber-500 text-xl" />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Family Friendly
                    </h4>
                    <p className="text-sm text-gray-500">
                      Kids menu & high chairs available
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex items-center gap-3">
                  <FaWheelchair className="text-amber-500 text-xl" />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Wheelchair Accessible
                    </h4>
                    <p className="text-sm text-gray-500">
                      Easy access for all guests
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 bg-gray-100 rounded-3xl p-6"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FaClock className="text-amber-500" />
              Reservation Policy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 text-sm">
              <ul className="space-y-2">
                <li>
                  ✓ Reservations are held for 15 minutes past the reservation
                  time.
                </li>
                <li>
                  ✓ For parties of 6 or more, a credit card may be required to
                  secure the reservation.
                </li>
              </ul>
              <ul className="space-y-2">
                <li>
                  ✓ Please notify us at least 2 hours in advance if you need to
                  cancel.
                </li>
                <li>
                  ✓ We accommodate dietary restrictions with advance notice.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Reservations;