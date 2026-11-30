import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEdit,
  FaTrash,
  FaStar,
  FaPlus,
  FaSearch,
  FaUtensils,
  FaFire,
  FaLeaf,
  FaClock,
  FaSpinner,
} from "react-icons/fa";
import {
  successToast,
  errorToast,
  warningToast,
} from "../../messages/toastify.js";

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/menu`);
      setMenuItems(response.data.data);
      setError(null);
    } catch (error) {
      setError("Failed to load menu items. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    setDeletingId(id);
    try {
      await axios.delete(`${API_URL}/menu/${id}`);
      setMenuItems((prev) => prev.filter((item) => item._id !== id));
      successToast("Menu item deleted successfully");
    } catch (error) {
      errorToast("Failed to delete item. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    {
      id: "all",
      name: "All",
      icon: FaUtensils,
      color: "bg-gray-100 text-gray-700",
    },
    {
      id: "starters",
      name: "Starters",
      icon: FaFire,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: "main",
      name: "Main Course",
      icon: FaUtensils,
      color: "bg-green-100 text-green-600",
    },
    {
      id: "breads",
      name: "Breads",
      icon: FaLeaf,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      id: "desserts",
      name: "Desserts",
      icon: FaStar,
      color: "bg-pink-100 text-pink-600",
    },
    {
      id: "beverages",
      name: "Beverages",
      icon: FaClock,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  const getCategoryColor = (category) => {
    const colors = {
      starters: "bg-orange-100 text-orange-600",
      main: "bg-green-100 text-green-600",
      breads: "bg-yellow-100 text-yellow-600",
      desserts: "bg-pink-100 text-pink-600",
      beverages: "bg-blue-100 text-blue-600",
    };
    return colors[category] || "bg-gray-100 text-gray-600";
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-16 h-16 border-4 border-amber-200 border-t-amber-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-medium">Loading menu items...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-center">
          <div className="text-6xl mb-4">😢</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchMenuItems}
            className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-500 mt-1">
            Manage your restaurant menu items
          </p>
        </div>
        <Link
          to="/dashboard/add"
          className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          <FaPlus size={16} /> Add New Item
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
          <p className="text-blue-600 text-sm font-medium">Total Items</p>
          <p className="text-2xl font-bold text-gray-900">{menuItems.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
          <p className="text-green-600 text-sm font-medium">In Stock</p>
          <p className="text-2xl font-bold text-gray-900">
            {menuItems.filter((i) => i.inStock).length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4">
          <p className="text-yellow-600 text-sm font-medium">Popular Items</p>
          <p className="text-2xl font-bold text-gray-900">
            {menuItems.filter((i) => i.popular).length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
          <p className="text-purple-600 text-sm font-medium">Categories</p>
          <p className="text-2xl font-bold text-gray-900">5</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl capitalize transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? "bg-amber-500 text-white shadow-md"
                    : `${cat.color} hover:opacity-80`
                }`}
              >
                <cat.icon size={14} />
                <span className="text-sm font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl">
          <div className="text-6xl mb-4">🍽️</div>
          <p className="text-gray-500 text-lg">No menu items found</p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={
                      item.image && item.image.startsWith("http")
                        ? item.image
                        : `http://localhost:9000/${item.image ? item.image.replace(/\\/g, "/") : ""}`
                    }
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    onError={(e) => {
                      // Agar image kisi wajah se load na ho sake toh fallback placeholder show kare
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/300?text=No+Image";
                    }}
                  />
                  <div
                    className={`absolute top-3 left-3 ${getCategoryColor(item.category)} px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1`}
                  >
                    <FaUtensils size={10} />
                    {item.category}
                  </div>
                  {item.popular && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-md">
                      <FaStar size={10} /> Popular
                    </div>
                  )}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="text-right">
                      <span className="text-amber-500 font-bold text-lg">
                        PKR {item.price}
                      </span>
                      <p className="text-xs text-gray-400">per plate</p>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-xs ${i < (item.rating || 4) ? "text-yellow-400" : "text-gray-200"}`}
                      />
                    ))}
                    <span className="text-xs text-gray-400 ml-1">
                      ({item.rating || 4})
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <FaClock size={10} />
                      <span>{item.prepTime || "15-20 min"}</span>
                    </div>
                    {item.dietary?.includes("halal") && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                        Halal
                      </span>
                    )}
                    {item.dietary?.includes("vegetarian") && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                        Veg
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Link
                      to={`/dashboard/edit-recipe/${item._id}`}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      <FaEdit
                        size={14}
                        className="group-hover:rotate-12 transition"
                      />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingId === item._id ? (
                        <>
                          <FaSpinner size={14} className="animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <FaTrash size={14} />
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredItems.length > 0 && (
        <div className="mt-8 text-center text-gray-500 text-sm">
          Showing {filteredItems.length} of {menuItems.length} menu items
        </div>
      )}
    </div>
  );
};

export default MenuManagement;