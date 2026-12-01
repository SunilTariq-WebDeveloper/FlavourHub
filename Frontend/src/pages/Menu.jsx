import React, { useState, useEffect } from "react";
import { FaStar, FaClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { successToast, errorToast } from "../messages/toastify.js";

const Menu = ({ searchTerm = "" }) => {
  const { addToCart } = useCart();
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [addingItemId, setAddingItemId] = useState(null);
  const navigate = useNavigate();
useEffect(() => {
  const fetchMenu = async () => {
    try {
      const res = await fetch("https://flavourhub-t6ko.onrender.com/api/menu");
      const data = await res.json();
      console.log("Fetched menu items:", data.data); // Debug log
      console.log(
        "Image URLs:",
        data.data.map((item) => ({ name: item.name, image: item.image })),
      ); // Debug log
      setMenuItems(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  fetchMenu();
}, []);
  const categories = [
    {
      id: "all",
      name: "All",
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "starters",
      name: "Starters",
      image:
        "https://images.unsplash.com/photo-1779738193214-fb11a306033a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: "main",
      name: "Main Course",
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "breads",
      name: "Breads",
      image:
        "https://images.unsplash.com/photo-1622623968350-50fa1a391cf2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnJlYWRzJTIwaW4lMjBwbGF0ZXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: "desserts",
      name: "Desserts",
      image:
        "https://images.unsplash.com/photo-1560969617-715be4e54d97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRlc2VydCUyMGluJTIwcGxhdGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: "beverages",
      name: "Beverages",
      image:
        "https://images.unsplash.com/photo-1621263764928-df1444c5e859?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      !searchTerm ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (item) => {
    setAddingItemId(item._id);
    addToCart(item, 1);
    successToast(`${item.name} added to cart!`);
    setTimeout(() => {
      setAddingItemId(null);
    }, 500);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col justify-center items-center bg-white/80 backdrop-blur-sm z-50">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-4 border-amber-200"></div>
          <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
        </div>
        <p className="mt-4 text-gray-700 font-medium animate-pulse">
          Loading delicious menu...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto mt-12 px-4">
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
            Authentic Flavors
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Our FlavourHub Menu
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the rich heritage of FlavourHub cuisine with our carefully
            crafted dishes
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className="group text-center"
            >
              <div
                className={`relative transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "transform scale-110"
                    : "hover:scale-105"
                }`}
              >
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 transition-all duration-300 ${
                    selectedCategory === category.id
                      ? "border-amber-500 shadow-lg"
                      : "border-transparent group-hover:border-amber-300"
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedCategory === category.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-amber-500 rounded-full"></div>
                )}
              </div>
              <span
                className={`block mt-2 text-sm font-medium transition-colors duration-300 ${
                  selectedCategory === category.id
                    ? "text-amber-500"
                    : "text-gray-600 group-hover:text-amber-500"
                }`}
              >
                {category.name}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div
                className="relative h-52 overflow-hidden cursor-pointer"
                onClick={() => navigate(`/menu/${item._id}`)}
              >
                <img
                  src={
                    item.image && item.image.startsWith("http")
                      ? item.image
                      : `https://flavourhub-t6ko.onrender.com/${item.image ? item.image.replace(/\\/g, "/").replace(/^\/+/, "") : ""}`
                  }
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/300?text=No+Image";
                  }}
                />
                {item.popular && (
                  <span className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Popular
                  </span>
                )}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <FaStar className="text-yellow-400 text-xs" />
                  <span className="text-xs font-semibold">
                    {item.rating || 4}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.name}
                  </h3>
                  <span className="text-amber-500 font-bold text-xl">
                    PKR {item.price}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <FaClock />
                    <span>{item.prepTime}</span>
                  </div>
                  {item.dietary?.includes("vegetarian") && (
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                      Vegetarian
                    </span>
                  )}
                  {item.dietary?.includes("halal") && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">
                      Halal
                    </span>
                  )}
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddToCart(item);
                  }}
                  disabled={addingItemId === item._id}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2.5 rounded-full font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingItemId === item._id ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No items found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;