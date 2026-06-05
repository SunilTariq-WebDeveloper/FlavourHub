import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaClock, FaUsers, FaBirthdayCake, FaGift } from "react-icons/fa";

const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      title: "Happy Hour",
      description: "50% off on all drinks & appetizers",
      time: "4pm - 7pm Daily",
      image:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      icon: FaClock,
      badge: "50% OFF",
    },
    {
      id: 2,
      title: "Family Feast",
      description: "Buy 3 main courses, get 1 free + Free drinks",
      time: "All Day Everyday",
      image:
        "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      icon: FaUsers,
      badge: "Buy 3 Get 1",
    },
    {
      id: 3,
      title: "Birthday Special",
      description: "Free dessert platter + 20% off on total bill",
      time: "On Your Birthday Week",
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      icon: FaBirthdayCake,
      badge: "Free Dessert",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
            Limited Time Deals
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Special <span className="text-amber-500">Offers</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't miss out on our amazing deals and promotions
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  {offer.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <offer.icon className="text-amber-500 text-lg" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {offer.title}
                  </h3>
                </div>

                <p className="text-gray-600 text-sm mb-3">
                  {offer.description}
                </p>

                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                  <FaClock className="text-amber-500" />
                  <span>{offer.time}</span>
                </div>

                <Link
                  to="/menu"
                  className="block text-center bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-300"
                >
                  Grab Offer
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-xs">
            *Terms and conditions apply. Offers cannot be combined with other
            promotions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;