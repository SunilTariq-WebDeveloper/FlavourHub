import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
  FaUserCircle,
  FaSignOutAlt,
  
  FaHistory,
  FaClipboardList,
  FaCog,
} from "react-icons/fa";
import {
  useUser,
  useClerk,
  SignInButton,
  SignUpButton,
} from "@clerk/clerk-react";
import { MdDashboard } from "react-icons/md";

const Header = ({ cartCount, setSearchTerm }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const { isSignedIn, user } = useUser();
  const { signOut } = useClerk();

  const location = useLocation();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);
  const isAdmin = user?.publicMetadata?.role === "admin";
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Reservations", path: "/reservations" },
    { name: "Contact", path: "/contact" },
  ];
  const userMenuItems = [
    { name: "My Orders", icon: FaHistory, path: "/my-orders" },
        ...(isAdmin
      ? [{ name: "Dashboard", icon: MdDashboard, path: "/dashboard" }]
      : []),
    {
      name: "My Reservations",
      icon: FaClipboardList,
      path: "/my-reservations",
    },
  ];
  const isHomePage = location.pathname === "/";
  const getHeaderStyles = () => {
    if (isHomePage) {
      return isScrolled
        ? "bg-white/95  shadow-md py-3"
        : "bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5";
    }
    return "bg-white shadow-lg py-3";
  };

  const getTextColor = () => {
    if (isHomePage && !isScrolled) return "text-white";
    return "text-gray-800";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      if (setSearchTerm) setSearchTerm(searchInput);
      navigate(`/menu?search=${encodeURIComponent(searchInput)}`);
      setIsSearchOpen(false);
      setSearchInput("");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };
  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`;
    }
    if (user?.firstName) return user.firstName[0];
    if (user?.emailAddresses?.[0]?.emailAddress) {
      return user.emailAddresses[0].emailAddress[0].toUpperCase();
    }
    return "U";
  };

  const getUserName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    if (user?.firstName) return user.firstName;
    if (user?.emailAddresses?.[0]?.emailAddress) {
      return user.emailAddresses[0].emailAddress.split("@")[0];
    }
    return "User";
  };

  const getUserEmail = () => {
    return user?.emailAddresses?.[0]?.emailAddress || "user@example.com";
  };

  const getUserImage = () => {
    return user?.imageUrl || null;
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${getHeaderStyles()}`}
    >
      <nav className="container py-2 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.3 }}
              className="w-9 h-9 bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center rounded-xl rotate-45 shadow-md"
            >
              <span className="text-white -rotate-45 font-bold text-xl">F</span>
            </motion.div>
            <span
              className={`text-xl sm:text-2xl font-bold tracking-tighter transition-colors ${getTextColor()}`}
            >
              FlavourHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition-all duration-300 hover:text-amber-500 ${
                  location.pathname === link.path
                    ? "text-amber-500"
                    : getTextColor()
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`transition-all hover:scale-110 ${getTextColor()} hover:text-amber-500`}
            >
              <FaSearch size={18} />
            </button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/cart")}
              className={`relative transition-all ${getTextColor()} hover:text-amber-500`}
            >
              <FaShoppingCart size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg"
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`transition-all hover:scale-110 ${getTextColor()} hover:text-amber-500 flex items-center gap-2`}
              >
                {isSignedIn && getUserImage() ? (
                  <img
                    src={getUserImage()}
                    alt="Profile"
                    className="w-7 h-7 rounded-full object-cover border-2 border-amber-500"
                  />
                ) : (
                  <FaUser size={18} />
                )}
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl overflow-hidden z-50 border border-gray-100"
                  >
                    {isSignedIn ? (
                      <>
                        <div className="px-4 py-3 bg-gradient-to-r from-amber-50 to-white border-b flex items-center gap-3">
                          {getUserImage() ? (
                            <img
                              src={getUserImage()}
                              alt={getUserName()}
                              className="w-10 h-10 rounded-full object-cover border-2 border-amber-500"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                              {getUserInitials()}
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {getUserName()}
                            </p>
                            <p className="text-xs text-gray-500">
                              {getUserEmail()}
                            </p>
                          </div>
                        </div>
                        <div className="py-2">
                          {userMenuItems.map((item) => (
                            <Link
                              key={item.name}
                              to={item.path}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <item.icon size={16} className="text-amber-500" />
                              {item.name}
                            </Link>
                          ))}
                          <hr className="my-1" />
                          <button
                            onClick={handleSignOut}
                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
                          >
                            <FaSignOutAlt size={16} />
                            Sign Out
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="p-4 space-y-2">
                        <SignInButton mode="modal">
                          <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-2.5 rounded-xl font-medium hover:shadow-lg transition">
                            Sign In
                          </button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                          <button className="w-full border-2 border-amber-500 text-amber-600 py-2.5 rounded-xl font-medium hover:bg-amber-50 transition">
                            Create Account
                          </button>
                        </SignUpButton>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <FaTimes size={22} className={getTextColor()} />
              ) : (
                <FaBars size={22} className={getTextColor()} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search for biryani, karahi, pizza..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full px-4 py-3 pl-11 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 text-gray-900"
                  autoFocus
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-6"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`block py-3 px-4 rounded-xl text-base font-medium transition-all ${
                        location.pathname === link.path
                          ? "bg-amber-50 text-amber-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {!isSignedIn && (
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="pt-4 mt-2 space-y-2 border-t border-gray-200"
                  >
                    <SignInButton mode="modal">
                      <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-xl font-medium">
                        Sign In
                      </button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button className="w-full border-2 border-amber-500 text-amber-600 py-3 rounded-xl font-medium">
                        Create Account
                      </button>
                    </SignUpButton>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;