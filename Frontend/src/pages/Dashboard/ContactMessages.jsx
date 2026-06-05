import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import {
  FaEye,
  FaReply,
  FaTrash,
  FaEnvelope,
  FaEnvelopeOpen,
  FaCheckDouble,
  FaSearch,
  FaUser,
  FaCalendar,
} from "react-icons/fa";
import { successToast, errorToast } from "../../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [replyText, setReplyText] = useState("");
  const { getToken } = useAuth();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const response = await axios.get(`${API_URL}/contact/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(response.data.data);
    } catch (error) {
      errorToast("Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status, replyMessage = null) => {
    try {
      const token = await getToken();
      await axios.put(
        `${API_URL}/contact/${id}/status`,
        { status, replyMessage },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      fetchMessages();
      successToast(`Message marked as ${status}`);
    } catch (error) {
      errorToast("Failed to update status");
    }
  };

  const deleteMessage = async (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        const token = await getToken();
        await axios.delete(`${API_URL}/contact/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchMessages();
        successToast("Message deleted successfully");
      } catch (error) {
        errorToast("Failed to delete message");
      }
    }
  };

  const handleReply = async () => {
    if (!replyText.trim()) {
      errorToast("Please enter a reply message");
      return;
    }
    await updateStatus(selectedMessage._id, "replied", replyText);
    setShowModal(false);
    setReplyText("");
    setSelectedMessage(null);
  };

  const getStatusBadge = (status) => {
    const badges = {
      unread: "bg-red-100 text-red-800",
      read: "bg-yellow-100 text-yellow-800",
      replied: "bg-green-100 text-green-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    if (status === "unread") return <FaEnvelope className="text-red-500" />;
    if (status === "read")
      return <FaEnvelopeOpen className="text-yellow-500" />;
    return <FaCheckDouble className="text-green-500" />;
  };

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || message.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: messages.length,
    unread: messages.filter((m) => m.status === "unread").length,
    read: messages.filter((m) => m.status === "read").length,
    replied: messages.filter((m) => m.status === "replied").length,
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
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage customer inquiries and messages
          </p>
        </div>
        <button
          onClick={fetchMessages}
          className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition"
        >
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Total Messages</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Unread</p>
          <p className="text-2xl font-bold text-red-600">{stats.unread}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Read</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.read}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-500 text-sm">Replied</p>
          <p className="text-2xl font-bold text-green-600">{stats.replied}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["all", "unread", "read", "replied"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg capitalize transition ${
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

      {/* Messages List */}
      <div className="space-y-4">
        {filteredMessages.map((message) => (
          <div
            key={message._id}
            className={`bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition ${
              message.status === "unread"
                ? "border-l-4 border-l-red-500"
                : "border-gray-100"
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <FaUser className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {message.name}
                    </h3>
                    <p className="text-sm text-gray-500">{message.email}</p>
                  </div>
                </div>
                <h4 className="font-medium text-gray-800 mb-1">
                  {message.subject}
                </h4>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {message.message}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusBadge(message.status)}`}
                >
                  {getStatusIcon(message.status)}
                  {message.status}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedMessage(message);
                      setShowModal(true);
                      if (message.status === "unread") {
                        updateStatus(message._id, "read");
                      }
                    }}
                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                    title="View Details"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedMessage(message);
                      setShowModal(true);
                    }}
                    className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition"
                    title="Reply"
                  >
                    <FaReply />
                  </button>
                  <button
                    onClick={() => deleteMessage(message._id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                  <FaCalendar size={10} />
                  {new Date(message.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}

        {filteredMessages.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No messages found</p>
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      {showModal && selectedMessage && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 p-5 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">
                Message Details
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">From</p>
                  <p className="font-semibold text-gray-900">
                    {selectedMessage.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {selectedMessage.email}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Received</p>
                  <p className="text-gray-700">
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">Subject</p>
                <p className="font-semibold text-gray-900">
                  {selectedMessage.subject}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Message</p>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
              </div>

              {selectedMessage.replyMessage && (
                <div>
                  <p className="text-xs text-gray-500">Your Reply</p>
                  <p className="text-green-700 bg-green-50 p-4 rounded-lg">
                    {selectedMessage.replyMessage}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Replied on:{" "}
                    {new Date(selectedMessage.repliedAt).toLocaleString()}
                  </p>
                </div>
              )}

              {selectedMessage.status !== "replied" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reply to Customer
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                    placeholder="Type your reply here..."
                  />
                  <button
                    onClick={handleReply}
                    className="mt-3 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    Send Reply
                  </button>
                </div>
              )}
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

export default ContactMessages;
