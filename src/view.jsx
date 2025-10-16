import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronRight, Star, MapPin, Calendar, Users, Menu, X, Heart, Share2, Eye, Bed, Utensils, Camera, ChevronLeft, Play, Award } from 'lucide-react';

const ThrillophiliaTourDetail = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState('9 days');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItineraryDay, setActiveItineraryDay] = useState(1);
  const [showAllImages, setShowAllImages] = useState(false);

  const tourImages = [
    {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      category: "Destinations"
    },
    {
      url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=600&fit=crop",
      category: "Stays"
    },
    {
      url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop",
      category: "Activity & Sightseeing"
    },
    {
      url: "https://images.unsplash.com/photo-1534270804882-6b5048b1c1fc?w=800&h=600&fit=crop",
      category: "Destinations"
    }
  ];

  const durationOptions = [
    { days: "8 days", price: "₹1,82,334", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=120&fit=crop" },
    { days: "9 days", price: "₹1,43,200", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=200&h=120&fit=crop", popular: true },
    { days: "11 days", price: "₹2,30,000", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=200&h=120&fit=crop" }
  ];

  const itinerary = [
    {
      day: 1,
      title: "Arrival in Rome | Day at Leisure",
      description: "Welcome to Rome! Check into your hotel and spend the day exploring the eternal city at your own pace.",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=250&fit=crop"
    },
    {
      day: 2,
      title: "Rome Hop On Hop Off Tour",
      description: "Discover Rome's iconic landmarks with our comprehensive hop-on-hop-off bus tour.",
      image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=400&h=250&fit=crop"
    },
    {
      day: 3,
      title: "Transfer to Florence | Day at Leisure",
      description: "Travel to the Renaissance city of Florence and explore its artistic treasures.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop"
    }
  ];

  const highlights = [
    "Enjoy a ride to Mount Titlis in ROTAIR, the world's first cable car that revolves 360 degrees and offers a breathtaking view of the snow-clad Alps.",
    "Walk on the highest-elevation suspension bridge in Europe, Titlis Cliff Walk, and enjoy the view of the most famous Titlis mountain in the world.",
    "Float along narrow canals and hidden passages in a traditional gondola while admiring the beauty of one of Italy's most magical cities, Venice.",
    "Be amazed by the magnificent beauty of Rhine Falls, the largest waterfall in Europe, and hear the mighty roar as you pass by it on a boat ride."
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % tourImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + tourImages.length) % tourImages.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center mr-2">
                    <span className="text-white font-bold text-sm">T</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">thrillophilia</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block flex-1 max-w-md mx-8">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for Dubai"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                <img src="https://flagcdn.com/w20/in.png" alt="India" className="w-5 h-3" />
                <span className="text-sm font-medium">INR ₹</span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
              <button className="hidden md:block text-gray-700 hover:text-gray-900 font-medium">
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
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          {/* Main Image */}
          <div className="lg:col-span-2 relative">
            <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden">
              <img
                src={tourImages[currentImageIndex].url}
                alt="Tour destination"
                className="w-full h-full object-cover"
              />
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition-all"
              >
                <ChevronLeft className="h-5 w-5 text-gray-800" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition-all"
              >
                <ChevronRight className="h-5 w-5 text-gray-800" />
              </button>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg text-sm">
                {tourImages[currentImageIndex].category}
              </div>
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 gap-2">
            {tourImages.slice(0, 4).map((image, index) => (
              <div
                key={index}
                className={`relative h-24 lg:h-32 rounded-lg overflow-hidden cursor-pointer ${
                  index === currentImageIndex ? 'ring-2 ring-orange-500' : ''
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img
                  src={image.url}
                  alt={image.category}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">{image.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tour Details */}
          <div className="lg:col-span-2">
            {/* Tour Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                    50% Off
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-green-500 fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                    <span className="text-sm text-gray-500">(207)</span>
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm">View All Images</span>
                </button>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Best of Switzerland & Italy with FREE Excursion to Mount Titlis
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>2 Days in Rome</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>1 Day in Florence</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>2 Days in Venice</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>4 Days in Zurich</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Bed className="h-4 w-4" />
                  <span>Stay Included</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Utensils className="h-4 w-4" />
                  <span>Breakfast Included</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Camera className="h-4 w-4" />
                  <span>Sightseeing Included</span>
                </div>
              </div>
            </div>

            {/* Choose Trip Duration */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Choose Trip Duration</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {durationOptions.map((option, index) => (
                  <div
                    key={index}
                    className={`relative border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedDuration === option.days
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDuration(option.days)}
                  >
                    <div className="relative h-20 rounded-lg overflow-hidden mb-3">
                      <img
                        src={option.image}
                        alt={option.days}
                        className="w-full h-full object-cover"
                      />
                      {option.popular && (
                        <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-xs">
                          Popular
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-gray-900">{option.days}</div>
                      <div className="text-sm text-gray-600">{option.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Destination Routes */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Destination Routes</h2>
              <div className="flex items-center space-x-2 text-sm bg-orange-50 p-3 rounded-lg">
                <span className="text-orange-600">Rome</span>
                <ChevronRight className="h-4 w-4 text-orange-600" />
                <span className="text-orange-600">Florence</span>
                <ChevronRight className="h-4 w-4 text-orange-600" />
                <span className="text-orange-600">Venice</span>
                <ChevronRight className="h-4 w-4 text-orange-600" />
                <span className="text-orange-600">Zurich</span>
              </div>
            </div>

            {/* Stay Category */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Stay Category</h2>
              <div className="inline-flex items-center space-x-2 bg-orange-50 px-4 py-2 rounded-lg">
                <span className="text-orange-600 font-medium">Deluxe</span>
                <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs">Selected</span>
              </div>
            </div>

            {/* Trip Highlights */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Trip Highlights</h2>
              <ul className="space-y-3">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Carousel */}
            <div className="mb-8">
              <div className="relative h-64 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=400&fit=crop"
                  alt="Tour destination"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 flex space-x-2">
                  <button className="bg-orange-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                    Itinerary
                  </button>
                  <button className="bg-white bg-opacity-80 text-gray-800 px-3 py-1 rounded-lg text-sm">
                    Summarised View
                  </button>
                  <button className="bg-white bg-opacity-80 text-gray-800 px-3 py-1 rounded-lg text-sm">
                    Activities
                  </button>
                  <button className="bg-white bg-opacity-80 text-gray-800 px-3 py-1 rounded-lg text-sm">
                    Stay
                  </button>
                  <button className="bg-white bg-opacity-80 text-gray-800 px-3 py-1 rounded-lg text-sm">
                    Transfers
                  </button>
                </div>
              </div>
            </div>

            {/* Itinerary */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Detailed Itinerary</h2>
              <div className="space-y-4">
                {itinerary.map((day, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg">
                    <div className="p-4 bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-orange-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                          DAY {day.day}
                        </div>
                        <h3 className="font-semibold text-gray-900">{day.title}</h3>
                      </div>
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    </div>
                    {activeItineraryDay === day.day && (
                      <div className="p-4 border-t">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-700 mb-4">{day.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>City Tour</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Camera className="h-4 w-4" />
                                <span>Sightseeing</span>
                              </div>
                            </div>
                          </div>
                          <div className="h-32 rounded-lg overflow-hidden">
                            <img
                              src={day.image}
                              alt={day.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Gallery */}
            <div className="mb-8">
              <div className="relative h-64 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop"
                  alt="Florence"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Play className="h-4 w-4" />
                    <span className="font-medium">Florence</span>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white bg-opacity-50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white bg-opacity-50 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-gray-900">INR 1,43,200</span>
                  <span className="text-sm text-gray-500">per Adult</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg text-gray-500 line-through">INR 2,65,185</span>
                  <span className="text-green-600 font-medium text-sm">SAVE INR 1,21,985</span>
                </div>
              </div>

              <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors mb-4">
                Send Enquiry
              </button>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Best of Switzerland & Italy with FREE Excursion To...</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">INR 1,43,200</span>
                    <span className="text-sm text-gray-600">per Adult</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <div className="flex">
                      <select className="px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50 text-sm">
                        <option>+91</option>
                      </select>
                      <input
                        type="tel"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Departure City *
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                        <option>Select City</option>
                        <option>Delhi</option>
                        <option>Mumbai</option>
                        <option>Bangalore</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Departure Date *
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      No. of Travellers *
                    </label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter number of travellers"
                    />
                  </div>
                </div>

                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                  Send Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ThrillophiliaTourDetail;