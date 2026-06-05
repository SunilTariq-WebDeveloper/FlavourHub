import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaPhone,
  FaEnvelope,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  successToast,
  errorToast,
  warningToast,
} from "../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getToken, isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn) {
      fetchMyReservations();
    }
  }, [isSignedIn]);

  const fetchMyReservations = async () => {
    try {
      setLoading(true);
      const token = await getToken();

      const response = await axios.get(
        `${API_URL}/reservations/my-reservations`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setReservations(response.data.data || []);
    } catch (error) {
      errorToast(error.response?.data?.error || "Failed to fetch reservations");
    } finally {
      setLoading(false);
    }
  };

  const cancelReservation = async (id) => {
    if (window.confirm("Are you sure you want to cancel this reservation?")) {
      try {
        const token = await getToken();
        await axios.delete(`${API_URL}/reservations/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        successToast("Reservation cancelled successfully");
        fetchMyReservations();
      } catch (error) {
        errorToast(
          error.response?.data?.error || "Failed to cancel reservation",
        );
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
      completed: "bg-blue-100 text-blue-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendarAlt className="text-3xl text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Please Login
            </h2>
            <p className="text-gray-500 mb-6">
              Login to view your reservations
            </p>
            <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold">
              Login Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 mt-16 to-white py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Reservations</h1>
          <p className="text-gray-500 mt-1">
            View and manage your table bookings
          </p>
        </div>

        {reservations.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendarAlt className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Reservations Yet
            </h3>
            <p className="text-gray-500 mb-6">
              You haven't made any reservations yet
            </p>
            <Link to={"/reservations"}>
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-xl font-medium">
                Book a Table
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reservations.map((res) => (
              <div
                key={res._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
              >
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-white">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Reservation</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(res.status)}`}
                    >
                      {res.status}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FaCalendarAlt className="text-amber-500" />
                    <span>{new Date(res.date).toLocaleDateString()}</span>
                    <FaClock className="text-amber-500 ml-2" />
                    <span>{res.time}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <FaUsers className="text-amber-500" />
                    <span>{res.guests} Guests</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <FaPhone className="text-amber-500" />
                    <span>{res.phone}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <FaEnvelope className="text-amber-500" />
                    <span>{res.email}</span>
                  </div>

                  {res.specialRequests && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-1">
                        Special Requests
                      </p>
                      <p className="text-sm text-gray-700">
                        {res.specialRequests}
                      </p>
                    </div>
                  )}

                  {res.status === "pending" && (
                    <button
                      onClick={() => cancelReservation(res._id)}
                      className="w-full mt-2 px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition flex items-center justify-center gap-2"
                    >
                      <FaTimesCircle /> Cancel Reservation
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReservations;