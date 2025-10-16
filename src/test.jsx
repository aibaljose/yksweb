import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronRight, Star, MapPin, Calendar, Users, Menu, X } from 'lucide-react';
import Logo from "./assets/image.png";
import bgvideo from "./assets/bg.mp4";
import Nav from './Nav'; 

const ThrillophiliaWebsite = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navElevated, setNavElevated] = useState(false);
  const categoryNavRef = React.useRef(null);
  const [packages, setPackages] = useState([]);
  const [togglevisa, setTogglevisa] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);



  //call api to get package data
  useEffect(() => {
    fetchPackageData();
  }, []);

  const fetchPackageData = async () => {
    try {
      const response = await fetch('https://ykstrip.in/user/getpackages');
      const data = await response.json();
      console.log(data.packages);
      setPackages(data.packages);
      // Process and set the data to state
    } catch (error) {
      console.error('Error fetching package data:', error);
    }
  }


  const europeTours = [
    // {
    //   id: data[0].id,
    //   title: data[0].title,
    //   duration: data[0].duration,
    //   rating: data[0].rating,
    //   reviews: data[0].reviews,
    //   originalPrice: data[0].originalPrice,
    //   price: data[0].price,
    //   savings: data[0].savings,
    //   image: data[0].image,
    //   destinations: data[0].destinations,
    //   highlights: data[0].highlights
    // },
    {
      id: 2,
      title: "Best Of Munnar | FREE Amusement Park Tickets",
      duration: "9 days & 8 nights",
      rating: 4.8,
      reviews: 240,
      originalPrice: "INR 3,87,030",
      price: "INR 2,91,000",
      savings: "INR 96,030",
      image: "https://images.unsplash.com/photo-1513494620969-1e35db419529?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      destinations: ["2D Copenhagen", "1D Geilo", "1D Oslo", "3D Stockholm"],
      highlights: ["FREE Amusement Park", "Northern lights", "Fjord experience"]
    },
    {
      id: 3,
      title: "Munnar Golden Trio | Kerala  & Tamil Nadu Tour",
      duration: "8 days & 7 nights",
      rating: 4.5,
      reviews: 32,
      originalPrice: "INR 2,24,900",
      price: "INR 1,73,000",
      savings: "INR 51,900",
      image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      destinations: ["2D Amsterdam", "2D Paris", "3D Lucerne", "1D Zurich"],
      highlights: ["Golden trio cities", "Eiffel Tower", "Swiss countryside"]
    }
  ];

  const categories = [
    { "id": "1", "category_name": "Kerala", "icon_path": "https://ykstrip.in/icons/house-boat.svg" },
    { "id": "2", "category_name": "Lakshadweep", "icon_path": "https://ykstrip.in/icons/palm-tree.svg" },
    { "id": "3", "category_name": "Manali", "icon_path": "https://ykstrip.in/icons/mountain.svg" },
    { "id": "4", "category_name": "Rajasthan", "icon_path": "https://ykstrip.in/icons/camel (2).svg" },
    { "id": "5", "category_name": "Golden Triangle", "icon_path": "https://ykstrip.in/icons/taj-mahal.svg" },
    { "id": "6", "category_name": "Andaman", "icon_path": "https://ykstrip.in/icons/surf.svg" },
    { "id": "7", "category_name": "Sikkim", "icon_path": "https://ykstrip.in/icons/buddha-statue.svg" },
    { "id": "8", "category_name": "Meghalaya", "icon_path": "https://ykstrip.in/icons/hiking.svg" },
    { "id": "9", "category_name": "Varanasi", "icon_path": "https://ykstrip.in/icons/temple.svg" },
    { "id": "11", "category_name": "Kashmir", "icon_path": "https://ykstrip.in/icons/cottag.svg" },
    { "id": "12", "category_name": "Goa", "icon_path": "https://ykstrip.in/icons/sunset_1086426.png" },
    { "id": "14", "category_name": "Ladakh", "icon_path": "https://ykstrip.in/icons/1234.png" },
    { "id": "15", "category_name": "Tamil Nadu", "icon_path": "https://ykstrip.in/icons/oil-tower_10480573.png" },
    { "id": "16", "category_name": "Pondicherry", "icon_path": "https://ykstrip.in/icons/fan_1555020.png" },
    { "id": "17", "category_name": "Hyderabad", "icon_path": "https://ykstrip.in/icons/hyderabad-charminar_2160071.png" }
  ];

  return (
    <div className="min-h-screen ">

      {/* Header */}
      <Nav isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      {/* Auto Image Slider */}
      {/* <div className="relative h-[60vh] overflow-hidden">
                {[
                  'https://media1.thrillophilia.com/filestore/0zgvde7k6oz6bcnxsy1m7odsu6rm_phe-phe-falls-in-meghalaya.webp?w=1536&dpr=1.3',
                  'https://media1.thrillophilia.com/filestore/jaaaak5lnp1as2ty56jf5emlrpp8_umngot-river-in-meghalaya.webp?w=1536&dpr=1.3',
                  'https://media1.thrillophilia.com/filestore/c7tdzcmzrxipgn5m4gp183gdoebf_waterfall-in-meghalaya.webp?w=1536&dpr=1.3'
                ].map((image, index) => (
                  <div
                  key={index}
                  className={`absolute w-full h-full transition-opacity duration-1000 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                  >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${image}?auto=format&fit=crop&w=1170&q=80)` }}
                  >
                    <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-30">
                    <h2 className="text-white text-4xl font-bold mb-4">Discover Amazing Places</h2>
                    <p className="text-white text-xl">Special offers up to 50% off</p>
                    </div>
                  </div>
                  </div>
                ))}
                
                {/* Slider Navigation Dots */}
      {/* <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {[0, 1, 2].map((index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                  ))}
                </div>
                </div> */}
      {/* Video Background */}
      <div className="relative h-[85vh] overflow-hidden">
        <video
          className="absolute w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={bgvideo} type="video/mp4" />
        </video>

        <div className="relative h-full flex flex-col items-center justify-center bg-black bg-opacity-30">
          <h2 className="text-white text-4xl font-bold mb-4">Discover Amazing Places</h2>
          <p className="text-white text-xl">Special offers up to 50% off</p>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${currentSlide === index ? 'bg-white' : 'bg-white/50'
                }`}
            />
          ))}
        </div>
      </div>


      {/*slider for categories*/}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-[50] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Left Arrow */}
            <button
              className="flex-shrink-0 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
              onClick={() => {
                if (categoryNavRef.current) {
                  categoryNavRef.current.scrollBy({
                    left: -200,
                    behavior: 'smooth'
                  });
                }
              }}
            >
              <ChevronRight className="h-5 w-5 text-gray-600 transform rotate-180" />
            </button>

            {/* Scrollable Categories */}
            <div
              ref={categoryNavRef}
              className="overflow-x-auto scrollbar-hide flex-1 mx-4"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              <div className="flex items-center space-x-8 min-w-max pb-2">
                {categories.map((category, index) => (
                  <div key={index} className="relative flex-shrink-0">
                    <div
                      className={`flex flex-col mt-3 items-center space-x-2 pb-2 ${category.active ? "border-b-2 border-orange-500" : ""
                        }`}
                    >
                      <img
                        src={category.icon_path}
                        alt={category.category_name}
                        className="w-6 h-6"
                      />
                      <span
                        className={`font-small whitespace-nowrap text-[14px] ${category.active ? "text-green-500" : "text-gray-600"
                          }`}
                      >
                        {category.category_name}
                      </span>
                      {category.trending && (
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full whitespace-nowrap">
                          Trending
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              className="flex-shrink-0 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
              onClick={() => {
                if (categoryNavRef.current) {
                  categoryNavRef.current.scrollBy({
                    left: 200,
                    behavior: 'smooth'
                  });
                }
              }}
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>


            {/* Right Buttons */}
                  <div className="hidden md:flex items-center space-x-4 flex-shrink-0 ml-4">
                    <button 
                    onClick={() => setTogglevisa(false)} 
                    className={`px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap
                      ${!togglevisa 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                    Tours
                    </button>
                    <button 
                    onClick={() => setTogglevisa(true)}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap
                      ${togglevisa
                      ? 'bg-green-500 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                    Visa
                    </button>
                  </div>
                  </div>
                </div>
                </div>

                {/* Category Navigation */}
      {/* <div
        ref={categoryNavRef}
        className={`bg-white border-b border-gray-200 sticky top-[80px] z-50 transition-shadow ${navElevated ? "shadow-md" : ""
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div
              className="overflow-x-auto scrollbar-hide"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch'
              }}
              ref={(el) => {
                if (el) {
                  setInterval(() => {
                    if (el.scrollLeft < el.scrollWidth - el.clientWidth) {
                      // Reduced scroll speed and using smooth animation
                      el.scrollBy({
                        left: 1,
                        behavior: 'smooth'
                      });
                    } else {
                      // Smooth reset to start
                      el.scrollTo({
                        left: 0,
                        behavior: 'smooth'
                      });
                    }
                  }, 80); // Increased interval for slower scrolling
                }
              }}
            >
              <div className="flex items-center space-x-8 min-w-max pb-2">
                {categories.map((category, index) => (
                  <div key={index} className="relative flex-shrink-0">
                    <div className={`flex flex-col mt-3 items-center space-x-2 pb-2 ${category.active ? 'border-b-2 border-orange-500' : ''}`}>
                      <img src={category.icon_path} alt={category.category_name} className="w-6 h-6" />
                      <span className={`font-small whitespace-nowrap text-[14px] ${category.active ? 'text-green-500' : 'text-gray-600'}`}>
                        {category.category_name}
                      </span>
                      {category.trending && (
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full whitespace-nowrap">
                          Trending
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4 flex-shrink-0 ml-4">
              <div className="hidden md:flex items-center space-x-4">
                <button className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors whitespace-nowrap">
                  Tours
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors whitespace-nowrap">
                  Visa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Intersection observer to toggle elevation shadow (React useEffect) */}
{togglevisa &&(<section>

 <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Trending</h1>
          <div className="flex items-center space-x-2 text-green-500 hover:text-orange-600 cursor-pointer">
            <span className="font-medium">View All</span>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <ChevronRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.filter(pkg => pkg.trending === 1).slice(0, 3).map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.package_image}
                  alt={pkg.package_name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Duration */}
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {pkg.no_of_days} Days
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {pkg.package_name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-green-500 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{pkg.trending}</span>
                    <span className="ml-1 text-sm text-gray-500">({pkg.package_description})</span>
                  </div>
                </div>

                {/* Destinations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {pkg.locations}
                  </span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">₹{pkg.discount_price}</span>
                      <span className="text-sm text-gray-500 line-through">₹{pkg.package_price}</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      SAVE ₹{pkg.package_price - pkg.discount_price}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex space-x-2">
                  <button onClick={() => window.location.href = `/package/1`} className="flex-1 border border-green-500 text-green-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-8">
          <div className="fl</main>ex space-x-2">
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-orange-500"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
          </div>
        </div>
      </main>
</section>)}



{!togglevisa &&(<section >
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Trending</h1>
          <div className="flex items-center space-x-2 text-green-500 hover:text-orange-600 cursor-pointer">
            <span className="font-medium">View All</span>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <ChevronRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.filter(pkg => pkg.trending === 1).slice(0, 3).map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.package_image}
                  alt={pkg.package_name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Duration */}
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {pkg.no_of_days} Days
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {pkg.package_name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-green-500 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{pkg.trending}</span>
                    <span className="ml-1 text-sm text-gray-500">({pkg.package_description})</span>
                  </div>
                </div>

                {/* Destinations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {pkg.locations}
                  </span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">₹{pkg.discount_price}</span>
                      <span className="text-sm text-gray-500 line-through">₹{pkg.package_price}</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      SAVE ₹{pkg.package_price - pkg.discount_price}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex space-x-2">
                  <button onClick={() => window.location.href = `/package/1`} className="flex-1 border border-green-500 text-green-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-orange-500"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
          </div>
        </div>
      </main>

       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Kerala</h1>
          <div className="flex items-center space-x-2 text-green-500 hover:text-orange-600 cursor-pointer">
            <span className="font-medium">View All</span>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <ChevronRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.slice(0, 3).map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.package_image}
                  alt={pkg.package_name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Duration */}
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {pkg.no_of_days} Days
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {pkg.package_name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-green-500 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{pkg.trending}</span>
                    <span className="ml-1 text-sm text-gray-500">({pkg.package_description})</span>
                  </div>
                </div>

                {/* Destinations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {pkg.locations}
                  </span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">₹{pkg.discount_price}</span>
                      <span className="text-sm text-gray-500 line-through">₹{pkg.package_price}</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      SAVE ₹{pkg.package_price - pkg.discount_price}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex space-x-2">
                  <button onClick={() => window.location.href = `/package/1`}  className="flex-1 border border-green-500 text-green-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-orange-500"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
          </div>
        </div>
      </main>

             <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Kerala</h1>
          <div className="flex items-center space-x-2 text-green-500 hover:text-orange-600 cursor-pointer">
            <span className="font-medium">View All</span>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <ChevronRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        {/* Tour Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.slice(0, 3).map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.package_image}
                  alt={pkg.package_name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Duration */}
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {pkg.no_of_days} Days
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {pkg.package_name}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-green-500 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{pkg.trending}</span>
                    <span className="ml-1 text-sm text-gray-500">({pkg.package_description})</span>
                  </div>
                </div>

                {/* Destinations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {pkg.locations}
                  </span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">₹{pkg.discount_price}</span>
                      <span className="text-sm text-gray-500 line-through">₹{pkg.package_price}</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      SAVE ₹{pkg.package_price - pkg.discount_price}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex space-x-2">
                  <button onClick={() => window.location.href = `/package/1`}  className="flex-1 border border-green-500 text-green-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-orange-500"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
            <button className="w-2 h-2 rounded-full bg-gray-300"></button>
          </div>
        </div>
      </main>
</section>)}
         <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">YKS Trip</h3>
              <p className="text-gray-400">Your trusted partner for unforgettable travel experiences around the world.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Destinations</a></li>
                <li><a href="#" className="hover:text-white">Packages</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">FAQs</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>123 Travel Street</li>
                <li>Mumbai, India 400001</li>
                <li>Phone: +91 98765 43210</li>
                <li>Email: info@travel.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TravelExplorer. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Tour/Activities Toggle */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex space-x-2">
          <button className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-medium">
            Tours
          </button>
          <button className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium">
            Activities
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThrillophiliaWebsite;