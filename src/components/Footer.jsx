import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-gray-700">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              EcoWare Solutions
            </h2>

            <p className="text-sm leading-relaxed mb-5">
              Premium sustainable and biodegradable tableware for wholesalers,
              restaurants, retailers, and eco-conscious brands worldwide.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition text-sm font-bold"
              >
                f
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition text-sm font-bold"
              >
                ig
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-700 transition text-sm font-bold"
              >
                in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="hover:text-green-400">Home</a></li>
              <li><a href="#about" className="hover:text-green-400">About</a></li>
              <li><a href="#products" className="hover:text-green-400">Products</a></li>
              <li><a href="#process" className="hover:text-green-400">Process</a></li>
              <li><a href="#reviews" className="hover:text-green-400">Reviews</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Products
            </h3>

            <ul className="space-y-3 text-sm">
              <li>Areca Leaf Plates</li>
              <li>Biodegradable Cups</li>
              <li>Wooden Cutlery</li>
              <li>Sugarcane Containers</li>
              <li>Custom Packaging</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <Mail size={18} className="text-green-400" />
                <span>sales@ecoware.com</span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="text-green-400" />
                <span>+91-9876543210</span>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="text-green-400" />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-center md:text-left">
            © 2026 EcoWare Solutions. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-green-700 text-white flex items-center justify-center hover:bg-green-800 transition"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;