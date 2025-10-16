import React from 'react'
import { Search, ChevronDown, ChevronRight, Star, MapPin, Calendar, Users, Menu, X } from 'lucide-react';

const Nav = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  return (
          <header className="sticky top-10 w-full shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-0">
                {/* Logo */}
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="flex items-center">
                      <div className="w-14 h-8 bg-[url('./assets/image.png')]  bg-cover rounded-lg flex items-center justify-center mr-2">
                        {/* <span className="text-white font-bold text-sm">YKS</span> */}
                      </div>
                      <span className="text-xl font-bold text-white">YKS Trips</span>
                    </div>
                  </div>
                </div>
    
                {/* Search Bar - Hidden on mobile */}
                <div className="hidden md:block flex-1 max-w-md mx-8">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search for Destinations"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>
    
                {/* Right Side */}
                <div className="flex items-center space-x-4">
                  <div className="hidden md:flex items-center space-x-2">
                    <img src="https://flagcdn.com/w20/in.png" alt="India" className="w-5 h-3" />
                    <span className="text-sm text-white font-medium">INR ₹</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </div>
                  <button className="hidden md:block text-white hover:text-white font-medium">
                    Login
                  </button>
                  <button
                    className="md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  >
                    {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </button>
                </div>
              </div>
            </div>
    
            {isMobileMenuOpen && (
              <div className="md:hidden bg-white border-t border-gray-200">
                <div className="px-4 py-2 space-y-1">
                  <div className="relative mb-3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search for Destinations"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full bg-gray-50"
                    />
                  </div>
                  <a href="#" className="block px-3 py-2 text-white hover:text-gray-900">Login</a>
                </div>
              </div>
            )}
          </header>
  )
}

export default Nav
