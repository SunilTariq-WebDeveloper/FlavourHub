import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { successToast } from "../messages/toastify";
import { useCart } from "../context/CartContext";

const FeaturedMenu = () => {
  const [addingItemId, setAddingItemId] = useState(null);
    const { addToCart } = useCart();
  const featuredItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      description:
        "Aromatic basmati rice cooked with tender chicken, exotic spices & saffron",
      price: 450,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1728745118618-941ec839208f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Chicken Karahi",
      description:
        "Traditional FlavourHub curry cooked in a wok with tomatoes, ginger & green chilies",
      price: 520,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Seekh Kabab",
      description:
        "Minced meat mixed with herbs & spices, grilled to perfection",
      price: 380,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  const handleAddToCart = (item) => {
    setAddingItemId(item._id);
    addToCart(item, 1);
    successToast(`${item.name} added to cart!`);
    setTimeout(() => {
      setAddingItemId(null);
    }, 500);
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
            Popular Dishes
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Featured FlavourHub Dishes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Our most loved traditional dishes that capture the authentic taste
            of Pakistan
          </p>
        </div>

        {/* Featured Items Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {featuredItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Popular
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                </div>

                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-amber-500 font-bold text-2xl">
                      Rs {item.price}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(item);
                    }}
                    disabled={addingItemId === item._id}
                    className="w-36 bg-amber-500 hover:bg-amber-600 text-white py-2.5 rounded-full font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {addingItemId === item._id ? "Adding..." : "Add to Cart"}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View Full Menu Button */}
        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;