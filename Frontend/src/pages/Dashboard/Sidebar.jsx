import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useUser, useClerk } from "@clerk/clerk-react";
import {
  FaUtensils,
  FaShoppingCart,
  FaCalendarAlt,
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaPlusCircle,
  FaChartLine,
  FaHome,
  FaGlobe
} from "react-icons/fa";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const { signOut } = useClerk();
  const sidebarRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  const menuItems = [
    {
      path: "/dashboard",
      name: "Menu Items",
      icon: FaUtensils,
      exact: true,
    },
    { path: "/dashboard/add", name: "Add Recipe", icon: FaPlusCircle },
    { path: "/dashboard/orders", name: "Orders", icon: FaShoppingCart },
    {
      path: "/dashboard/reservations",
      name: "Reservations",
      icon: FaCalendarAlt,
    },
    { path: "/dashboard/users", name: "Users", icon: FaUsers },
    {
      path: "/dashboard/contact-messages",
      name: "Contact Messages",
      icon: FaEnvelope,
    },
  ];

  const isActive = (path, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobile &&
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile, isOpen]);

  useEffect(() => {
    if (isMobile) {
      setIsOpen(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobile, isOpen]);
  const getUserInitials = () => {
    if (user?.fullName) return user.fullName.charAt(0).toUpperCase();
    if (user?.firstName) return user.firstName.charAt(0).toUpperCase();
    return "A";
  };

  const getUserName = () => {
    if (user?.fullName) return user.fullName;
    if (user?.firstName) return user.firstName;
    return "Admin User";
  };

  const getUserEmail = () => {
    return user?.primaryEmailAddress?.emailAddress || "admin@flavourhub.com";
  };

  return (
    <>
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full bg-white shadow-2xl transition-all duration-300 ease-in-out z-50 flex flex-col
          ${isOpen ? "w-72" : "w-20"}
        `}
        style={{
          transform:
            isMobile && !isOpen ? "translateX(-100%)" : "translateX(0)",
        }}
      >
        <div
          className={`flex items-center ${isOpen ? "justify-between px-6" : "justify-center px-4"} py-6 border-b border-gray-100`}
        >
          {isOpen && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl rotate-45 flex items-center justify-center shadow-lg">
                <span className="text-white -rotate-45 font-bold text-xl">
                  F
                </span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent">
                  FlavourHub
                </h1>
                <p className="text-xs text-gray-400">Admin Panel</p>
              </div>
            </div>
          )}
          {!isOpen && (
            <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl rotate-45 flex items-center justify-center shadow-lg">
              <span className="text-white -rotate-45 font-bold text-xl">F</span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="text-gray-400 hover:text-amber-500 transition-colors"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
        <div
          className={`${isOpen ? "px-6 py-5" : "px-4 py-5"} border-b border-gray-100`}
        >
          <div
            className={`flex ${isOpen ? "flex-row items-center gap-3" : "flex-col items-center gap-2"}`}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md flex-shrink-0">
              {getUserInitials()}
            </div>
            {isOpen && (
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">
                  {getUserName()}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {getUserEmail()}
                </p>
              </div>
            )}
          </div>
        </div>
        <nav className="flex-1 py-6 overflow-y-auto">
          <div className={`space-y-1.5 ${isOpen ? "px-4" : "px-3"}`}>
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`flex items-center transition-all duration-200 rounded-xl group
                  ${
                    isActive(item.path, item.exact)
                      ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-50 hover:text-amber-600"
                  }
                  ${isOpen ? "px-4 py-3 gap-3" : "px-3 py-3 justify-center"}
                `}
                title={!isOpen ? item.name : ""}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {isOpen && (
                  <span className="font-medium text-sm">{item.name}</span>
                )}
                {!isOpen && (
                  <div className="fixed left-20 ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-50 shadow-lg">
                    {item.name}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </nav>
        <div
          className={`${isOpen ? "px-6 py-3" : "px-4 py-3"} border-t border-gray-100`}
        >
          <button
            onClick={() => navigate("/")}
            className={`flex items-center transition-all duration-200 rounded-xl text-white bg-gradient-to-r from-green-500 to-green-600 hover:shadow-lg hover:scale-105 w-full
              ${isOpen ? "px-4 py-3 gap-3" : "px-3 py-3 justify-center"}
            `}
          >
            <FaGlobe size={20} className="flex-shrink-0" />
            {isOpen && (
              <span className="font-medium text-sm">Visit Website</span>
            )}
          </button>
        </div>
        <div
          className={`${isOpen ? "px-6 py-5" : "px-4 py-5"} border-t border-gray-100 mt-auto`}
        >
          <button
            onClick={handleLogout}
            className={`flex items-center transition-all duration-200 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 w-full
              ${isOpen ? "px-4 py-3 gap-3" : "px-3 py-3 justify-center"}
            `}
          >
            <FaSignOutAlt size={20} className="flex-shrink-0" />
            {isOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </aside>
      {isMobile && !isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <FaBars size={20} />
        </button>
      )}
    </>
  );
};
export default Sidebar;