import React from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaTrophy,
  FaHeart,
  FaClock,
  FaUtensils,
  FaStar,
  FaHandsHelping,
  FaFire,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: FaLeaf,
      title: "Fresh Ingredients",
      description:
        "We source only the freshest, locally-sourced ingredients from FlavourHub farms for authentic taste.",
    },
    {
      icon: FaFire,
      title: "Traditional Recipes",
      description:
        "Centuries-old family recipes passed down through generations, cooked with traditional methods.",
    },
    {
      icon: FaTrophy,
      title: "Award-Winning Chefs",
      description:
        "Our master chefs bring decades of experience and numerous culinary accolades.",
    },
    {
      icon: FaHeart,
      title: "Made with Love",
      description:
        "Every dish is prepared with passion, care, and the warmth of FlavourHub hospitality.",
    },
    {
      icon: FaClock,
      title: "Quick Service",
      description:
        "We value your time and ensure prompt service without compromising authentic flavors.",
    },
    {
      icon: FaHandsHelping,
      title: "Family Friendly",
      description:
        "Warm, welcoming atmosphere perfect for family gatherings and celebrations.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold uppercase tracking-wider">
            Why Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Why Choose <span className="text-amber-500">Us</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience authentic FlavourHub hospitality and culinary excellence
          </p>
        </div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100"
            >
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-amber-500 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="text-3xl text-amber-500 group-hover:text-amber-600 transition-colors" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {reason.description}
              </p>

              {/* Decorative Line */}
              <div className="w-12 h-0.5 bg-amber-200 mx-auto mt-4 group-hover:w-20 transition-all duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-gray-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">
                15+
              </div>
              <div className="text-gray-600 text-sm">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">
                50+
              </div>
              <div className="text-gray-600 text-sm">Signature Dishes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">
                10k+
              </div>
              <div className="text-gray-600 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-500 mb-2">
                100%
              </div>
              <div className="text-gray-600 text-sm">Halal Certified</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;