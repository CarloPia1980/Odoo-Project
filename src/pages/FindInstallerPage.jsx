import { Link } from "react-router-dom";
import { MapPin, Search, Star, Phone, Globe, ArrowLeft } from "lucide-react";

export default function FindInstallerPage() {
  const installers = [
    {
      name: "Performance Plus Garage",
      address: "123 Speed St, Tuner City, TC 12345",
      phone: "(555) 123-4567",
      website: "www.performanceplus.com",
      rating: 4.9,
      reviews: 127,
      specialties: ["Turbo Systems", "Exhaust", "Engine Builds"],
      distance: "2.3 miles",
    },
    {
      name: "Apex Automotive",
      address: "456 Racing Ave, Tuner City, TC 12346",
      phone: "(555) 234-5678",
      website: "www.apexauto.com",
      rating: 4.8,
      reviews: 89,
      specialties: ["Suspension", "Brakes", "Wheels"],
      distance: "4.7 miles",
    },
    {
      name: "Boost Brothers",
      address: "789 Horsepower Blvd, Tuner City, TC 12347",
      phone: "(555) 345-6789",
      website: "www.boostbros.com",
      rating: 4.7,
      reviews: 156,
      specialties: ["Turbo Systems", "Intercoolers", "Piping"],
      distance: "6.1 miles",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#4AC742] text-white py-8">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center text-white/80 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-4">
            <MapPin className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Find Installer</h1>
              <p className="text-white/80 text-lg">Locate certified UGR installers near you</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Search Form */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Search className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Find Installers Near You</h2>
              </div>
            </div>
            <div className="p-6">
              <form className="grid md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700">
                    ZIP Code
                  </label>
                  <input
                    id="zipCode"
                    type="text"
                    placeholder="Enter your ZIP code"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>
                <div>
                  <label htmlFor="radius" className="block text-sm font-medium text-gray-700">
                    Search Radius
                  </label>
                  <select
                    id="radius"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  >
                    <option value="25">25 miles</option>
                    <option value="50">50 miles</option>
                    <option value="100">100 miles</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  >
                    <Search className="w-4 h-4 mr-2 inline" />
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Installer Results */}
          <div className="grid gap-6">
            {installers.map((installer, index) => (
              <div key={index} className="border rounded-lg hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{installer.name}</h3>
                          <div className="flex items-center space-x-1 mb-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(installer.rating)
                                      ? "text-yellow-400 fill-current"
                                      : "text-gray-400"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">
                              {installer.rating} ({installer.reviews} reviews)
                            </span>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-200 text-gray-900 text-xs">
                          {installer.distance}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{installer.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4" />
                          <span>{installer.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4" />
                          <span>{installer.website}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Specialties:</h4>
                        <div className="flex flex-wrap gap-2">
                          {installer.specialties.map((specialty, i) => (
                            <span key={i} className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-3">
                      <button className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                        Contact Installer
                      </button>
                      <button className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                        View Details
                      </button>
                      <button className="w-full text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                        Get Directions
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Become an Installer */}
          <div className="mt-8 border rounded-lg shadow-sm bg-[#4AC742]/5">
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Become a UGR Certified Installer</h3>
              <p className="text-gray-600 mb-6">
                Join our network of certified installers and grow your business with UGR performance parts.
              </p>
              <button className="bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                Apply to Become an Installer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}