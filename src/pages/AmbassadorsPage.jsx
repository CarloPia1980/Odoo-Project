import { Link } from "react-router-dom";
import { Users, Star, Camera, ArrowLeft, CheckCircle } from "lucide-react";
import AlexR from "../assets/professional-automotive-influencer-with-lamborghin.jpg";
import SarahC from "../assets/female-automotive-youtuber-with-mclaren.jpg";
import MikeT from "../assets/automotive-content-creator-with-audi-r8.jpg";
// import prod4 from "../assets/racing-brake-pads-automotive.jpg";

export default function AmbassadorsPage() {
  const ambassadors = [
    {
      name: "Alex Rodriguez",
      specialty: "Lamborghini Builds",
      followers: "2.3M",
      platform: "Instagram",
      image: AlexR,
    },
    {
      name: "Sarah Chen",
      specialty: "McLaren Tuning",
      followers: "1.8M",
      platform: "YouTube",
      image: SarahC,
    },
    {
      name: "Mike Thompson",
      specialty: "Audi Performance",
      followers: "950K",
      platform: "TikTok",
      image: MikeT,
    },
  ];

  const benefits = [
    {
      icon: Star,
      title: "Exclusive Products",
      description: "Early access to new UGR products and prototypes",
    },
    {
      icon: Camera,
      title: "Content Support",
      description: "Professional photography and video production support",
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Join our exclusive ambassador community and events",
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
            <Users className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">UGR Ambassadors</h1>
              <p className="text-white/80 text-lg">Join our community of automotive influencers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Program Overview */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Become a UGR Ambassador</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6 text-lg">
                The UGR Ambassador Program connects passionate automotive content creators with our brand. We're looking
                for influencers who share our commitment to performance, quality, and innovation. Join our community and
                help showcase the best in automotive performance.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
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

          {/* Current Ambassadors */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Meet Our Ambassadors</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                {ambassadors.map((ambassador, index) => (
                  <div key={index} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={ambassador.image || "/placeholder.svg"}
                        alt={ambassador.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{ambassador.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{ambassador.specialty}</p>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                          {ambassador.followers} followers
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-200 text-gray-900 text-xs">
                          {ambassador.platform}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-[#4AC742]">What We're Looking For</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Minimum 50K followers on primary platform</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">High-quality automotive content</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Engaged and active community</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Passion for performance automotive</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Professional content creation skills</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-[#4AC742]">What You'll Get</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Free UGR products for content creation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Exclusive access to new releases</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Commission on sales through your content</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Professional photography support</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Invitation to exclusive UGR events</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Apply to Become a UGR Ambassador</h2>
            </div>
            <div className="p-6">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Your full name"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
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
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="primaryPlatform" className="block text-sm font-medium text-gray-700">
                      Primary Platform
                    </label>
                    <select
                      id="primaryPlatform"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    >
                      <option value="">Select platform</option>
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                      <option value="tiktok">TikTok</option>
                      <option value="twitter">Twitter</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="followers" className="block text-sm font-medium text-gray-700">
                      Follower Count
                    </label>
                    <input
                      id="followers"
                      type="text"
                      placeholder="Number of followers"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="socialLinks" className="block text-sm font-medium text-gray-700">
                    Social Media Links
                  </label>
                  <textarea
                    id="socialLinks"
                    placeholder="Please provide links to your social media profiles..."
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] h-24"
                  />
                </div>

                <div>
                  <label htmlFor="contentStyle" className="block text-sm font-medium text-gray-700">
                    Content Style & Specialty
                  </label>
                  <textarea
                    id="contentStyle"
                    placeholder="Describe your content style and automotive specialty..."
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] h-24"
                  />
                </div>

                <div>
                  <label htmlFor="whyUGR" className="block text-sm font-medium text-gray-700">
                    Why UGR?
                  </label>
                  <textarea
                    id="whyUGR"
                    placeholder="Tell us why you want to partner with Underground Performance..."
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