import React, { useState } from "react";
import {
  Search,
  Phone,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/logo.png";
import { Link } from "react-router";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  return (
    <>
      <div className="bg-purple-800 text-white text-center py-3 px-4 relative z-40">
        <p className="text-sm font-medium">
          THIS WEEKEND SALE 20% OFF ON ALL PRODUCTS
        </p>
      </div>
      <div className="w-full fixed top-0 z-30 flex justify-center bg-base-100 text-base-content bg-opacity-90 backdrop-blur transition-shadow duration-100 [transform:translate3d(0,0,0)]">
        {/* Main Navbar */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between ">
            {/* Logo */}
            <div className="flex items-center flex-col justify-center space-x-4">
              <div className="flex items-center justify-center w-25 h-25 ">
                <img
                  className="w-full h-full object-cover"
                  src={logo}
                  alt="logo"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Loyal Furniture
                </h1>
              </div>
            </div>
            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex items-center lg:justify-between flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <div className="flex">
                  <div className="relative">
                    <button
                      onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                      className="flex items-center px-4 py-2 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      All Categories
                      <ChevronDown className="ml-2 h-4 w-4" />
                    </button>
                    {isCategoryOpen && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-300 rounded-md shadow-lg z-10">
                        <div className="py-1">
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Living Room
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Bedroom
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Dining Room
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            Office
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Search product"
                    className="flex-1 px-4 py-2 border border-l-0 border-r-0 border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm"
                  />
                  <button className="px-4 py-2 bg-purple-800 text-white rounded-r-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center flex-col justify-between gap-6">
              {/* Phone Number - Desktop */}
              <div className="hidden lg:flex  justify-center items-center text-gray-700">
                <Phone className="h-5 w-5 mr-2" />
                <span className="text-lg font-medium">01973227349</span>
              </div>

              <div className="flex flex-row items-center space-x-2">
                {/* User Account */}
                <button className="p-2 text-gray-700 hover:text-purple-800 transition-colors">
                  <User className="h-6 w-6" />
                </button>

                {/* Wishlist */}
                <button className="p-2 text-gray-700 hover:text-purple-800 transition-colors relative">
                  <Heart className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 bg-purple-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    0
                  </span>
                </button>

                {/* Shopping Cart */}
                <button className="p-2 text-gray-700 hover:text-purple-800 transition-colors relative">
                  <ShoppingBag className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 bg-purple-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    0
                  </span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-purple-800 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center justify-center space-x-8 p-4">
            <Link
              to={"/"}
              className="text-gray-900 font-medium hover:text-purple-800 transition-colors"
            >
              Home
            </Link>
            <a
              href="#"
              className="text-gray-700 hover:text-purple-800 transition-colors"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-purple-800 transition-colors"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-purple-800 transition-colors"
            >
              Help Center
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <div className="flex">
                  <div className="relative">
                    <button
                      onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                      className="flex items-center px-3 py-2 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md text-sm font-medium text-gray-700"
                    >
                      Categories
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    {isCategoryOpen && (
                      <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg z-10">
                        <div className="py-1">
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700"
                          >
                            Living Room
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700"
                          >
                            Bedroom
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700"
                          >
                            Dining Room
                          </a>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-700"
                          >
                            Office
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Search product"
                    className="flex-1 px-3 py-2 border border-l-0 border-r-0 border-gray-300 text-sm"
                  />
                  <button className="px-3 py-2 bg-purple-800 text-white rounded-r-md">
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Mobile Phone */}
              <div className="flex items-center text-gray-700 py-2">
                <Phone className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">01973227349</span>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <a href="#" className="block py-2 text-gray-900 font-medium">
                  Home
                </a>
                <a href="#" className="block py-2 text-gray-700">
                  Shop
                </a>
                <a href="#" className="block py-2 text-gray-700">
                  About Us
                </a>
                <a href="#" className="block py-2 text-gray-700">
                  Help Center
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
