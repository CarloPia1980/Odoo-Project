import { Link } from "react-router-dom";
import { Building2, Users, TrendingUp, ArrowLeft, CheckCircle, DollarSign } from "lucide-react";

export default function WholesalePage() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Pricing",
      description: "Volume discounts and wholesale pricing tiers",
    },
    {
      icon: TrendingUp,
      title: "Marketing Support",
      description: "Co-op advertising and promotional materials",
    },
    {
      icon: Users,
      title: "Technical Support",
      description: "Dedicated technical support for dealers",
    },
    {
      icon: Building2,
      title: "Territory Protection",
      description: "Exclusive dealer territories available",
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
            <Building2 className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Wholesale & Dealer Program</h1>
              <p className="text-white/80 text-lg">Partner with UGR to grow your business</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Program Overview */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Join the UGR Dealer Network</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6 text-lg">
                Underground Performance offers comprehensive wholesale and dealer programs designed to help automotive
                businesses succeed. Join our network of authorized dealers and gain access to industry-leading
                performance parts, competitive pricing, and unmatched support.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 bg-[#4AC742]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-8 h-8 text-[#4AC742]" />
                      </div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Program Tiers */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <div className="text-center">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs mb-2">
                    Authorized Dealer
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-[#4AC742] mb-2">15%</div>
                  <p className="text-gray-600">Discount</p>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>15% wholesale discount</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Marketing materials</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Technical support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Online dealer portal</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border border-[#4AC742] rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <div className="text-center">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-[#4AC742] text-white text-xs mb-2">
                    Premium Dealer
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-[#4AC742] mb-2">25%</div>
                  <p className="text-gray-600">Discount</p>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>25% wholesale discount</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Co-op advertising funds</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Priority technical support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Territory protection</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Training programs</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <div className="text-center">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-200 text-gray-900 text-xs mb-2">
                    Master Dealer
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-[#4AC742] mb-2">35%</div>
                  <p className="text-gray-600">Discount</p>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>35% wholesale discount</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Exclusive product access</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Custom pricing options</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#4AC742]" />
                    <span>Regional exclusivity</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Apply to Become a UGR Dealer</h2>
            </div>
            <div className="p-6">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      placeholder="Your business name"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contactName" className="block text-sm font-medium text-gray-700">
                      Contact Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      placeholder="Your full name"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="text"
                      placeholder="(555) 123-4567"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    Business Address
                  </label>
                  <textarea
                    id="address"
                    placeholder="Full business address"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] h-24"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">
                      Business Type
                    </label>
                    <select
                      id="businessType"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    >
                      <option value="">Select business type</option>
                      <option value="performance-shop">Performance Shop</option>
                      <option value="auto-parts-store">Auto Parts Store</option>
                      <option value="dealership">Dealership</option>
                      <option value="online-retailer">Online Retailer</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="yearsInBusiness" className="block text-sm font-medium text-gray-700">
                      Years in Business
                    </label>
                    <input
                      id="yearsInBusiness"
                      type="text"
                      placeholder="Number of years"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700">
                    Experience with Performance Parts
                  </label>
                  <textarea
                    id="experience"
                    placeholder="Tell us about your experience selling performance automotive parts..."
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] h-24"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                >
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}