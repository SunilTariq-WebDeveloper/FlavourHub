import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import hero_image from '../images/delicious-biryani-plate-with-fresh-chicken-leg-and-basmati-rice-wallpaper-free-photo.jpg'


const Hero = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },  
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] },
    },
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/menu?search=${encodeURIComponent(searchTerm)}`;
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-neutral-900">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{ backgroundImage:`url(${hero_image})`,backgroundPosition: "center 30%",}} />
        {/* Sophisticated Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 py-20 sm:py-24 md:py-28 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-white mb-4 sm:mb-6 leading-tight sm:leading-[1.15]">
            Authentic <span className="text-amber-500 italic">FlavourHub</span>,
            <br className="hidden sm:block" />
            Traditional Flavours
          </h1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
            Experience the rich heritage of FlavourHub cuisine. From sizzling
            BBQ to aromatic biryani, every bite takes you closer to home.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          variants={itemVariants}
          className="max-w-2xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0"
        >
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search for biryani, karahi, BBQ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 pl-10 sm:pl-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base"
            />
            <FaSearch className="absolute left-3 sm:left-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-base sm:text-xl" />
            <button
              type="submit"
              className="absolute right-1 sm:right-2 top-1/2 transform -translate-y-1/2 bg-amber-500 hover:bg-amber-600 text-white px-3 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition"
            >
              Search
            </button>
          </form>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center px-4 sm:px-0"
        >
          <Link
            to="/reservations"
            className="w-full sm:w-auto group relative px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 bg-amber-600 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25 hover:-translate-y-0.5 text-center"
          >
            <span className="relative z-10">Book a Table</span>
            <div className="absolute inset-0 bg-amber-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>

          <Link
            to="/menu"
            className="w-full sm:w-auto px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 border-2 border-white/40 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-sm hover:shadow-xl text-center"
          >
            View Our Menu
          </Link>
        </motion.div>

        {/* Popular FlavourHub Dishes Tags */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-2 sm:gap-3 justify-center mt-8 sm:mt-10 px-2"
        >
          <span className="text-gray-400 text-xs sm:text-sm">Popular:</span>
          <button className="text-gray-300 text-xs sm:text-sm hover:text-amber-400 transition">
            Biryani
          </button>
          <button className="text-gray-300 text-xs sm:text-sm hover:text-amber-400 transition">
            Karahi
          </button>
          <button className="text-gray-300 text-xs sm:text-sm hover:text-amber-400 transition">
            Seekh Kabab
          </button>
          <button className="text-gray-300 text-xs sm:text-sm hover:text-amber-400 transition">
            Nihari
          </button>
          <button className="text-gray-300 text-xs sm:text-sm hover:text-amber-400 transition">
            Haleem
          </button>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />
    </section>
  );
};

export default Hero;