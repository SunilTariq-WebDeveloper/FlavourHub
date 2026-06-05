import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import {
  FaEye,
  FaCheck,
  FaTimes,
  FaTruck,
  FaUtensils,
  FaSearch,
  FaDownload,
  FaClock,
  FaBox,
  FaEdit,
  FaMoneyBillWave,
} from "react-icons/fa";
import { successToast, errorToast } from "../../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [updating, setUpdating] = useState(false);
  const { getToken } = useAuth();

  const [statusForm, setStatusForm] = useState({
    orderStatus: "",
    paymentStatus: "",
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const response = await axios.get(`${API_URL}/orders/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(response.data.data);
    } catch (error) {
      errorToast("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateBothStatuses = async () => {
    setUpdating(true);
    try {
      const token = await getToken();
      await axios.put(
        `${API_URL}/orders/${selectedOrder._id}/both-status`,
        {
          orderStatus: statusForm.orderStatus,
          paymentStatus: statusForm.paymentStatus,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      fetchOrders();
      setShowStatusModal(false);
      setShowModal(false);
      successToast("Order status updated successfully");
    } catch (error) {
      errorToast("Failed to update order status");
    } finally {
      setUpdating(false);
    }
  };

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setStatusForm({
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
    });
    setShowStatusModal(true);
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

  const getPaymentStatusBadge = (status) => {
    const badges = {
      pending: "bg-yellow-100 text-yellow-800",
      paid: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FaClock className="text-yellow-500" />;
      case "confirmed":
        return <FaCheck className="text-blue-500" />;
      case "preparing":
        return <FaUtensils className="text-purple-500" />;
      case "ready":
        return <FaBox className="text-indigo-500" />;
      case "delivered":
        return <FaTruck className="text-green-500" />;
      case "cancelled":
        return <FaTimes className="text-red-500" />;
      default:
        return null;
    }
  };

  const orderStatusOptions = [
    { value: "pending", label: "Pending", color: "bg-yellow-500" },
    { value: "confirmed", label: "Confirmed", color: "bg-blue-500" },
    { value: "preparing", label: "Preparing", color: "bg-purple-500" },
    { value: "ready", label: "Ready", color: "bg-indigo-500" },
    { value: "delivered", label: "Delivered", color: "bg-green-500" },
    { value: "cancelled", label: "Cancelled", color: "bg-red-500" },
  ];

  const paymentStatusOptions = [
    { value: "pending", label: "Pending", color: "bg-yellow-500" },
    { value: "paid", label: "Paid", color: "bg-green-500" },
    { value: "failed", label: "Failed", color: "bg-red-500" },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerDetails?.firstName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      order.customerDetails?.lastName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || order.orderStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.orderStatus === "pending").length,
    confirmed: orders.filter((o) => o.orderStatus === "confirmed").length,
    delivered: orders.filter((o) => o.orderStatus === "delivered").length,
    revenue: orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0),
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 text-sm mt-1">Manage customer orders</p>
        </div>
        <button
          onClick={fetchOrders}
          className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition flex items-center gap-2"
        >
          <FaDownload size={14} /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Total Orders</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Confirmed</p>
          <p className="text-2xl font-bold text-blue-600">{stats.confirmed}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Delivered</p>
          <p className="text-2xl font-bold text-green-500">{stats.delivered}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Revenue</p>
          <p className="text-2xl font-bold text-green-600">
            Rs: {stats.revenue.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order number or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              "all",
              "pending",
              "confirmed",
              "preparing",
              "ready",
              "delivered",
              "cancelled",
            ].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-2 rounded-lg capitalize text-sm transition ${
                  filterStatus === status
                    ? "bg-amber-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Order #</p>
                <p className="font-semibold text-gray-900">
                  {order.orderNumber}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedOrder(order);
                    setShowModal(true);
                  }}
                  className="px-3 py-1.5 text-blue-600 bg-blue-50 rounded-lg text-sm hover:bg-blue-100 transition flex items-center gap-1"
                >
                  <FaEye size={12} /> View
                </button>
                <button
                  onClick={() => openStatusModal(order)}
                  className="px-3 py-1.5 text-amber-600 bg-amber-50 rounded-lg text-sm hover:bg-amber-100 transition flex items-center gap-1"
                >
                  <FaEdit size={12} /> Update
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <p className="text-xs text-gray-500">Customer</p>
                <p className="text-sm font-medium text-gray-900">
                  {order.customerDetails?.firstName}{" "}
                  {order.customerDetails?.lastName}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {order.customerDetails?.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Contact</p>
                <p className="text-sm text-gray-700">
                  {order.customerDetails?.phone}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {order.customerDetails?.city}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Items</p>
                <p className="text-sm font-medium text-gray-900">
                  {order.items?.length || 0} items
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-sm font-bold text-amber-600">
                  Rs: {order.totalAmount?.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Payment</p>
                <p className="text-sm capitalize text-gray-700">
                  {order.paymentMethod}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusBadge(order.paymentStatus)}`}
                >
                  {order.paymentStatus}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <div className="flex items-center gap-1 mt-1">
                  {getStatusIcon(order.orderStatus)}
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(order.orderStatus)}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Ordered on: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No orders found</p>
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
                <FaTimes size={20} />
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
                  <p className="text-xs text-gray-500">Order Status</p>
                  <p
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(selectedOrder.orderStatus)}`}
                  >
                    {selectedOrder.orderStatus}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Payment Status</p>
                  <p
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusBadge(selectedOrder.paymentStatus)}`}
                  >
                    {selectedOrder.paymentStatus}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Customer Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Name</p>
                    <p className="text-gray-900">
                      {selectedOrder.customerDetails?.firstName}{" "}
                      {selectedOrder.customerDetails?.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="text-gray-900">
                      {selectedOrder.customerDetails?.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Phone</p>
                    <p className="text-gray-900">
                      {selectedOrder.customerDetails?.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Address</p>
                    <p className="text-gray-900">
                      {selectedOrder.customerDetails?.address},{" "}
                      {selectedOrder.customerDetails?.city}
                    </p>
                  </div>
                </div>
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
                        Rs: {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>Rs: {selectedOrder.subtotal?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span>Rs: {selectedOrder.deliveryFee?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span>Rs: {selectedOrder.tax?.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-amber-500">
                      RS: {selectedOrder.totalAmount?.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {selectedOrder.customerDetails?.notes && (
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-500">Order Notes</p>
                  <p className="text-gray-900 mt-1">
                    {selectedOrder.customerDetails.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 p-5 flex justify-end">
              <button
                onClick={() => {
                  setShowModal(false);
                  openStatusModal(selectedOrder);
                }}
                className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {showStatusModal && selectedOrder && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowStatusModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Update Status</h2>
              <p className="text-gray-500 text-sm mt-1">
                Order #{selectedOrder.orderNumber}
              </p>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <FaTruck className="text-amber-500" /> Order Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {orderStatusOptions.map((status) => (
                    <button
                      key={status.value}
                      onClick={() =>
                        setStatusForm({
                          ...statusForm,
                          orderStatus: status.value,
                        })
                      }
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                        statusForm.orderStatus === status.value
                          ? `${status.color} text-white`
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {status.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <FaMoneyBillWave className="text-amber-500" /> Payment Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {paymentStatusOptions.map((status) => (
                    <button
                      key={status.value}
                      onClick={() =>
                        setStatusForm({
                          ...statusForm,
                          paymentStatus: status.value,
                        })
                      }
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                        statusForm.paymentStatus === status.value
                          ? `${status.color} text-white`
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {status.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setShowStatusModal(false)}
                className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={updateBothStatuses}
                disabled={updating}
                className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition disabled:opacity-50"
              >
                {updating ? "Updating..." : "Update Status"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;