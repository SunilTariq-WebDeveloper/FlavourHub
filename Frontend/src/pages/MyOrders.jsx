import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import { motion } from "framer-motion";
import {
  FaEye,
  FaTruck,
  FaUtensils,
  FaClock,
  FaBox,
  FaCheckCircle,
  FaTimesCircle,
  FaShoppingBag,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  successToast,
  errorToast,
  warningToast,
} from "../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { getToken, isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn) {
      fetchMyOrders();
    }
  }, [isSignedIn]);

  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      const token = await getToken();

      const response = await axios.get(`${API_URL}/orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(response.data.data);
    } catch (error) {
      errorToast(error.response?.data?.error || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      preparing: "bg-purple-100 text-purple-800",
      ready: "bg-indigo-100 text-indigo-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FaClock className="text-yellow-500" />;
      case "confirmed":
        return <FaCheckCircle className="text-blue-500" />;
      case "preparing":
        return <FaUtensils className="text-purple-500" />;
      case "ready":
        return <FaBox className="text-indigo-500" />;
      case "delivered":
        return <FaTruck className="text-green-500" />;
      case "cancelled":
        return <FaTimesCircle className="text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusSteps = (currentStatus) => {
    const steps = [
      { name: "Order Placed", status: "pending", icon: FaClock },
      { name: "Confirmed", status: "confirmed", icon: FaCheckCircle },
      { name: "Preparing", status: "preparing", icon: FaUtensils },
      { name: "Ready", status: "ready", icon: FaBox },
      { name: "Delivered", status: "delivered", icon: FaTruck },
    ];

    const currentIndex = steps.findIndex((s) => s.status === currentStatus);

    return steps.map((step, index) => ({
      ...step,
      isCompleted: index <= currentIndex,
      isCurrent: step.status === currentStatus,
    }));
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-20 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingBag className="text-3xl text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Please Login
            </h2>
            <p className="text-gray-500 mb-6">
              Login to view your order history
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
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-500 mt-1">Track your order history</p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingBag className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Orders Yet
            </h3>
            <p className="text-gray-500 mb-6">
              You haven't placed any orders yet
            </p>
            <Link to={"/menu"}>
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-xl font-medium">
                Browse Menu
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const statusSteps = getStatusSteps(order.orderStatus);

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
                >
                  <div className="bg-gradient-to-r from-gray-50 to-white p-5 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Order Number</p>
                        <p className="font-semibold text-gray-900">
                          {order.orderNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Order Date</p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(order.orderStatus)}`}
                        >
                          {order.orderStatus}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setShowModal(true);
                          }}
                          className="px-3 py-1 text-blue-600 bg-blue-50 rounded-lg text-sm hover:bg-blue-100 transition flex items-center gap-1"
                        >
                          <FaEye size={12} /> Details
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-sm font-medium text-gray-900">Items</p>
                      <p className="text-sm font-semibold text-amber-600">
                        Total: ${order.totalAmount?.toFixed(2)}
                      </p>
                    </div>
                    <div className="space-y-2">
                      {order.items?.slice(0, 2).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-sm">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-amber-500">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                      {order.items?.length > 2 && (
                        <p className="text-xs text-gray-400 text-center pt-2">
                          +{order.items.length - 2} more items
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-5 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-4">Order Progress</p>
                    <div className="relative">
                      <div className="flex justify-between">
                        {statusSteps.map((step, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col items-center flex-1"
                          >
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step.isCompleted
                                  ? "bg-green-500 text-white"
                                  : step.isCurrent
                                    ? "bg-amber-500 text-white"
                                    : "bg-gray-200 text-gray-400"
                              }`}
                            >
                              {step.isCompleted ? (
                                <FaCheckCircle className="text-sm" />
                              ) : (
                                <step.icon className="text-sm" />
                              )}
                            </div>
                            <p
                              className={`text-xs mt-2 text-center ${
                                step.isCompleted || step.isCurrent
                                  ? "text-gray-700 font-medium"
                                  : "text-gray-400"
                              }`}
                            >
                              {step.name}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 -z-10">
                        <div
                          className="h-full bg-green-500 transition-all duration-500"
                          style={{
                            width: `${(statusSteps.filter((s) => s.isCompleted).length - 1) * 25}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showModal && selectedOrder && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimesCircle size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Order Number</p>
                  <p className="font-semibold text-gray-900">
                    {selectedOrder.orderNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Order Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(selectedOrder.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Payment Method</p>
                  <p className="font-semibold text-gray-900 capitalize">
                    {selectedOrder.paymentMethod}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Payment Status</p>
                  <p
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      selectedOrder.paymentStatus === "paid"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {selectedOrder.paymentStatus}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Delivery Address
                </h3>
                <p className="text-gray-700">
                  {selectedOrder.customerDetails?.address},{" "}
                  {selectedOrder.customerDetails?.city}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Order Items
                </h3>
                <div className="space-y-3">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-amber-500">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${selectedOrder.subtotal?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span>${selectedOrder.deliveryFee?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span>${selectedOrder.tax?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-amber-500">
                      ${selectedOrder.totalAmount?.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 p-5 flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
