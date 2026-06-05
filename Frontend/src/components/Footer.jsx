import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYelp,
  FaHeart,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-500 flex items-center justify-center rounded-sm rotate-45">
                <span className="text-white -rotate-45 font-bold text-xl">
                  F
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tighter">
                FlavourHub
              </h3>
            </div>
            <p className="text-gray-400 mb-5 leading-relaxed text-sm">
              Serving authentic Pakistani cuisine with love since 2010.
              Experience the best traditional flavors in town.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-gray-900 p-2.5 rounded-full text-gray-400 hover:bg-amber-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <FaFacebook size={18} />
              </a>
         
              <a
                href="#"
                className="bg-gray-900 p-2.5 rounded-full text-gray-400 hover:bg-amber-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <FaInstagram size={18} />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-amber-500 relative inline-block">
              Quick Links
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 mt-1"></div>
            </h3>
            <ul className="space-y-3">
              {[
                "About",
                "Menu",
                "Reservations",
                "Contact",
                "Special Offers",
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={`/${item.toLowerCase().replace(/\s+/g, "")}`}
                    className="text-gray-400 hover:text-amber-500 transition duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-amber-500 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-amber-500 relative inline-block">
              Opening Hours
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 mt-1"></div>
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex justify-between pb-2 border-b border-gray-900">
                <span>Monday - Thursday:</span>
                <span className="text-white">11am - 10pm</span>
              </li>
              <li className="flex justify-between pb-2 border-b border-gray-900">
                <span>Friday - Saturday:</span>
                <span className="text-white">11am - 11pm</span>
              </li>
              <li className="flex justify-between pb-2 border-b border-gray-900">
                <span>Sunday:</span>
                <span className="text-white">12pm - 9pm</span>
              </li>
              <li className="mt-4 pt-2">
                <div className="bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                  <span className="text-amber-500 font-semibold block text-xs mb-1">
                    🍕 Happy Hour
                  </span>
                  <span className="text-gray-300 text-xs">
                    4pm - 7pm (Mon-Fri) | 50% OFF on drinks
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-5 text-amber-500 relative inline-block">
              Get in Touch
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 mt-1"></div>
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm mb-6">
              <li className="flex items-start gap-3 hover:text-amber-500 transition duration-300">
                <FaMapMarkerAlt className="text-amber-500 mt-0.5" />
                <span>Modal Town, Street 12, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 hover:text-amber-500 transition duration-300">
                <FaPhone className="text-amber-500" />
                <span>+92 325 1987313</span>
              </li>
              <li className="flex items-center gap-3 hover:text-amber-500 transition duration-300">
                <FaEnvelope className="text-amber-500" />
                <span>info@flavourhub.com</span>
              </li>
            </ul>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-900 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2026 FlavourHub. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Made with</span>
              <FaHeart className="text-amber-500 animate-pulse" />
              <span>for Pakistani cuisine lovers</span>
            </div>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-500 hover:text-amber-500 transition"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-amber-500 transition"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;