import Nav from './Nav'
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Check, X, MapPin, Calendar, Users, Star, Heart, Share2, Phone, Mail } from 'lucide-react';

const PackageView = () => {
  const [activeDay, setActiveDay] = useState(null);
  const [showAllImages, setShowAllImages] = useState(false);

  const images = [
    { url: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=800', alt: 'Fjord Cruise' },
    { url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400', alt: 'Mountains' },
    { url: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400', alt: 'Hotels' },
    { url: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400', alt: 'Ferry' },
    { url: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=400', alt: 'City' },
  ];

  const itinerary = [
    {
      day: 1,
      title: 'Arrival in Oslo',
      description: 'Arrive at Oslo Airport and transfer to your hotel. Evening free to explore the city on your own. Visit the Oslo Opera House or take a stroll along the Aker Brygge waterfront.',
      meals: 'Dinner',
      stay: 'Hotel in Oslo'
    },
    {
      day: 2,
      title: 'Oslo Sightseeing',
      description: 'Full day city tour including Vigeland Sculpture Park, Viking Ship Museum, and the Royal Palace. Experience the rich history and culture of Norway\'s capital city.',
      meals: 'Breakfast, Lunch',
      stay: 'Hotel in Oslo'
    },
    {
      day: 3,
      title: 'Oslo to Flam - Norway in a Nutshell',
      description: 'Experience the famous Norway in a Nutshell journey. Travel by scenic train through mountains and valleys, followed by a spectacular fjord cruise.',
      meals: 'Breakfast',
      stay: 'Hotel in Flam'
    },
    {
      day: 4,
      title: 'Flam - Fjord Cruise & Bergen',
      description: 'Morning fjord cruise through the stunning Sognefjord. Afternoon transfer to Bergen via scenic routes. Check into your hotel in Bergen.',
      meals: 'Breakfast, Dinner',
      stay: 'Hotel in Bergen'
    },
    {
      day: 5,
      title: 'Bergen Exploration',
      description: 'Explore Bergen\'s colorful Bryggen wharf, take the Floibanen funicular for panoramic views, and visit the Fish Market. Optional excursion to nearby waterfalls.',
      meals: 'Breakfast',
      stay: 'Hotel in Bergen'
    },
    {
      day: 6,
      title: 'Bergen to Oslo',
      description: 'Morning at leisure in Bergen. Afternoon train journey back to Oslo through scenic Norwegian countryside.',
      meals: 'Breakfast',
      stay: 'Hotel in Oslo'
    },
    {
      day: 7,
      title: 'Departure from Oslo',
      description: 'Breakfast at hotel. Check out and transfer to Oslo Airport for your departure flight. Take home wonderful memories of Norway.',
      meals: 'Breakfast',
      stay: 'N/A'
    }
  ];

  const inclusions = [
    '6 nights accommodation in 3/4 star hotels',
    'Daily breakfast at hotels',
    '3 dinners as per itinerary',
    'FREE Fjord Cruise in Flam',
    'Norway in a Nutshell experience',
    'All transfers and transportation',
    'Professional English-speaking guide',
    'All sightseeing as per itinerary',
    'Bergen city tour with funicular ride',
    'Oslo city tour with museum entries'
  ];

  const exclusions = [
    'International flights',
    'Travel insurance',
    'Visa fees',
    'Meals not mentioned in itinerary',
    'Personal expenses and tips',
    'Optional activities',
    'Drinks during meals',
    'Porter charges at hotels'
  ];

  const policies = [
    {
      title: 'Cancellation Policy',
      content: '• 30+ days before departure: 25% of tour cost\n• 15-29 days: 50% of tour cost\n• 7-14 days: 75% of tour cost\n• Less than 7 days: 100% of tour cost'
    },
    {
      title: 'Payment Terms',
      content: '• 25% advance payment at booking\n• Balance 30 days before departure\n• Payment via bank transfer, credit card, or online'
    },
    {
      title: 'Child Policy',
      content: '• Children under 5 years: Free (no extra bed)\n• Children 5-12 years: 50% of adult cost\n• Children above 12: Full adult cost'
    }
  ];

  const knowBeforeYouGo = [
    'Valid passport with 6 months validity required',
    'Schengen visa mandatory for Indian citizens',
    'Best time to visit: May to September',
    'Currency: Norwegian Krone (NOK)',
    'Average temperature: 10-20°C in summer',
    'Carry warm clothing even in summer',
    'Power plugs: Type C and F (European standard)',
    'English widely spoken throughout Norway'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">TravelExplorer</div>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Destinations</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Packages</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header> */}

        <Nav  />

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 py-6 mt-[80px]">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-96 md:h-[500px]">
          <div className="col-span-4 md:col-span-2 row-span-2 relative overflow-hidden rounded-lg">
            <img src={images[0].url} alt={images[0].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
          {images.slice(1, 5).map((img, idx) => (
            <div key={idx} className="relative overflow-hidden rounded-lg">
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              {idx === 3 && (
                <button 
                  onClick={() => setShowAllImages(true)}
                  className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-semibold hover:bg-opacity-60 transition"
                >
                  View All Images
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Package Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4" />
                <span>Oslo • Flam • Bergen</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Norway in a Nutshell with FREE Fjord Cruise Ride
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">4.5</span>
                  <span className="text-gray-600">(37 reviews)</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-full">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">8D/7N</span>
                </div>
                <div className="bg-green-50 px-4 py-2 rounded-full font-medium text-green-700">
                  Transfer Included
                </div>
                <div className="bg-purple-50 px-4 py-2 rounded-full font-medium text-purple-700">
                  Stay Included
                </div>
                <div className="bg-orange-50 px-4 py-2 rounded-full font-medium text-orange-700">
                  Breakfast Included
                </div>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Experience the breathtaking beauty of Norway with our comprehensive 8-day package. This incredible journey takes you through Norway's most iconic destinations including Oslo, Flam, and Bergen. Witness stunning fjords, dramatic mountains, and charming Nordic cities.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The highlight of this trip is the complimentary fjord cruise through the majestic Norwegian fjords, offering you unparalleled views of cascading waterfalls, snow-capped peaks, and picturesque villages. Perfect for nature lovers and adventure seekers alike!
              </p>
            </div>

            {/* Itinerary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Detailed Itinerary</h2>
              <div className="space-y-3">
                {itinerary.map((day) => (
                  <div key={day.day} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setActiveDay(activeDay === day.day ? null : day.day)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {day.day}
                        </div>
                        <span className="font-semibold text-left">{day.title}</span>
                      </div>
                      {activeDay === day.day ? <ChevronUp /> : <ChevronDown />}
                    </button>
                    {activeDay === day.day && (
                      <div className="p-4 bg-gray-50 border-t">
                        <p className="text-gray-700 mb-3">{day.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">Meals:</span>
                            <span className="text-gray-600">{day.meals}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">Stay:</span>
                            <span className="text-gray-600">{day.stay}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Inclusions & Exclusions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-green-700">✓ Inclusions</h3>
                  <ul className="space-y-2">
                    {inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-red-700">✗ Exclusions</h3>
                  <ul className="space-y-2">
                    {exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <X className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Know Before You Go */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Know Before You Go</h2>
              <ul className="grid md:grid-cols-2 gap-3">
                {knowBeforeYouGo.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Terms & Policies</h2>
              <div className="space-y-4">
                {policies.map((policy, idx) => (
                  <div key={idx} className="border-l-4 border-blue-600 pl-4">
                    <h3 className="font-semibold text-lg mb-2">{policy.title}</h3>
                    <p className="text-gray-700 whitespace-pre-line">{policy.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-gray-900">₹1,78,900</span>
                  <span className="text-gray-500">per adult</span>
                </div>
                <div className="text-gray-500 line-through">₹2,20,047</div>
                <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold mt-2">
                  Save ₹41,147
                </div>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg mb-4 transition">
                Send Enquiry
              </button>

              <div className="border-t pt-4 space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-500">Call us</div>
                    <div className="font-semibold">+91 98765 43210</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-500">Email us</div>
                    <div className="font-semibold">support@travel.com</div>
                  </div>
                </div>
              </div>

              <div className="border-t mt-4 pt-4 space-y-2">
                <h3 className="font-semibold mb-2">Why Book With Us?</h3>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Best price guarantee</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>24/7 customer support</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Flexible cancellation</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />
                  <span>Trusted by 10,000+ travelers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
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

      {/* Image Modal */}
      {showAllImages && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setShowAllImages(false)}
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
          >
            ×
          </button>
          <div className="max-w-4xl w-full">
            <div className="grid grid-cols-2 gap-4">
              {images.map((img, idx) => (
                <img key={idx} src={img.url} alt={img.alt} className="w-full h-64 object-cover rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default PackageView;


