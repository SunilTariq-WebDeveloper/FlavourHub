import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaCheck,
  FaTimes,
  FaClock,
  FaCalendarAlt,
  FaUsers,
  FaComment,
  FaTimesCircle,
  FaCheckCircle,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaUtensils,
} from "react-icons/fa";
import { successToast, errorToast } from "../../messages/toastify.js";

const DashboardReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState({
    today: 0,
    totalGuests: 0,
    pending: 0,
  });

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await axios.get(
        "https://flavourhub-t6ko.onrender.com/api/reservations/all",
      );
      const data = res.data.data;
      setReservations(data);

      const today = new Date().toISOString().split("T")[0];
      const todayReservations = data.filter(
        (r) => r.date?.split("T")[0] === today,
      );
      const pendingReservations = data.filter((r) => r.status === "pending");
      const totalGuests = data.reduce((sum, r) => sum + (r.guests || 0), 0);

      setStats({
        today: todayReservations.length,
        totalGuests: totalGuests,
        pending: pendingReservations.length,
      });
    } catch (err) {
      errorToast("Failed to fetch reservations");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(
        `https://flavourhub-t6ko.onrender.com/api/reservations/update/${id}`,
        {
          status: newStatus,
        },
      );
      setReservations(
        reservations.map((res) =>
          res._id === id ? { ...res, status: newStatus } : res,
        ),
      );
      setShowModal(false);
      successToast(`Reservation ${newStatus} successfully`);
    } catch (err) {
      errorToast("Failed to update reservation status");
    }
  };

  const viewSpecialRequests = (reservation) => {
    setSelectedReservation(reservation);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedReservation(null);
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reservations</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage table bookings and customer reservations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Today's Reservations</p>
              <p className="text-2xl font-bold text-gray-900">{stats.today}</p>
            </div>
            <FaCalendarAlt className="text-amber-500 text-3xl" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Guests</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalGuests}
              </p>
            </div>
            <FaUsers className="text-amber-500 text-3xl" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.pending}
              </p>
            </div>
            <FaClock className="text-amber-500 text-3xl" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Guests
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Special Request
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
                </tr>
            </thead>
              </table>
            <tbody className="divide-y divide-gray-100">
              {reservations.map((res) => (
                <tr key={res._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {res.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {res.guests}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(res.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {res.time}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {res.phone}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(res.status)}`}
                    >
                      {res.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {res.specialRequests ? (
                      <button
                        onClick={() => viewSpecialRequests(res)}
                        className="flex items-center gap-1 text-blue-500 hover:text-blue-600 transition"
                      >
                        <FaComment className="text-sm" />
                        <span className="text-xs">View</span>
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">No Special Request</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(res._id, "confirmed")}
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                        title="Confirm"
                      >
                        <FaCheckCircle />
                      </button>
                      <button
                        onClick={() => updateStatus(res._id, "cancelled")}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Cancel"
                      >
                        <FaTimesCircle />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
        </div>
        {reservations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No reservations found</p>
          </div>
        )}
      </div>

      {showModal && selectedReservation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-hidden shadow-2xl animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-5 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Special Request</h2>
                  <p className="text-white/80 text-sm mt-1">
                    Customer's special instructions
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition flex items-center justify-center"
                >
                  <FaTimes size={18} />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="flex items-start gap-3 mb-5 pb-3 border-b border-gray-100">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <FaUser className="text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Customer Name
                  </p>
                  <p className="text-gray-900 font-semibold text-lg">
                    {selectedReservation.name}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5 pb-3 border-b border-gray-100">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <p className="text-gray-700 text-sm">
                      {selectedReservation.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaPhone className="text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-400">Phone</p>
                    <p className="text-gray-700 text-sm">
                      {selectedReservation.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-5 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <FaCalendarAlt className="text-amber-500" />
                  <p className="font-semibold text-gray-900">
                    Reservation Details
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 ml-6">
                  <div>
                    <p className="text-xs text-gray-400">Date</p>
                    <p className="text-gray-700 text-sm">
                      {new Date(selectedReservation.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Time</p>
                    <p className="text-gray-700 text-sm">
                      {selectedReservation.time}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Guests</p>
                    <p className="text-gray-700 text-sm">
                      {selectedReservation.guests} people
                    </p>
                  </div>
                </div>
              </div>

              {selectedReservation.occasion &&
                selectedReservation.occasion !== "none" && (
                  <div className="mb-5 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <FaUtensils className="text-amber-500" />
                      <p className="font-semibold text-gray-900">Occasion</p>
                    </div>
                    <p className="text-gray-700 text-sm ml-6 mt-1 capitalize">
                      {selectedReservation.occasion}
                    </p>
                  </div>
                )}

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200">
                <div className="flex items-center gap-2 mb-3">
                  <FaComment className="text-amber-500 text-lg" />
                  <p className="font-semibold text-gray-900">
                    Special Request Message
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  "
                  {selectedReservation.specialRequests ||
                    "No special requests provided."}
                  "
                </p>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  updateStatus(selectedReservation._id, "confirmed")
                }
                className="px-5 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition flex items-center gap-2 font-medium"
              >
                <FaCheck /> Confirm Reservation
              </button>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default DashboardReservations;