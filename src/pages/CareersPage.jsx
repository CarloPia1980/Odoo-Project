import { Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  ArrowLeft,
  Users,
  Wrench,
  TrendingUp,
} from "lucide-react";

export default function CareersPage() {
  const openPositions = [
    {
      title: "Senior Automotive Engineer",
      department: "Engineering",
      location: "Charlotte, NC",
      type: "Full-time",
      salary: "$85,000 - $120,000",
      description: "Lead the development of next-generation turbo systems and performance upgrades.",
      requirements: ["5+ years automotive engineering experience", "Turbocharger design experience", "CAD proficiency"],
    },
    {
      title: "Performance Tuner",
      department: "Technical",
      location: "Charlotte, NC",
      type: "Full-time",
      salary: "$65,000 - $90,000",
      description: "Develop and optimize ECU calibrations for high-performance vehicles.",
      requirements: ["ECU tuning experience", "Dyno operation skills", "Performance vehicle knowledge"],
    },
    {
      title: "Digital Marketing Manager",
      department: "Marketing",
      location: "Remote",
      type: "Full-time",
      salary: "$60,000 - $80,000",
      description: "Drive digital marketing initiatives and grow our online presence.",
      requirements: ["3+ years digital marketing", "Social media expertise", "Automotive industry knowledge"],
    },
    {
      title: "Customer Service Representative",
      department: "Support",
      location: "Charlotte, NC",
      type: "Full-time",
      salary: "$35,000 - $45,000",
      description: "Provide exceptional customer support and technical assistance.",
      requirements: ["Customer service experience", "Automotive knowledge preferred", "Strong communication skills"],
    },
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Market-competitive compensation packages",
    },
    {
      icon: Users,
      title: "Great Team",
      description: "Work with passionate automotive enthusiasts",
    },
    {
      icon: Wrench,
      title: "Hands-on Work",
      description: "Work directly with cutting-edge performance parts",
    },
    {
      icon: TrendingUp,
      title: "Growth Opportunities",
      description: "Advance your career in a growing company",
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
            <Briefcase className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Careers at UGR</h1>
              <p className="text-white/80 text-lg">Join our team of automotive performance experts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Company Culture */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Why Work at Underground Performance?</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6 text-lg">
                At UGR, we're more than just a company – we're a community of automotive enthusiasts who are passionate
                about pushing the boundaries of performance. Join our team and help shape the future of automotive
                performance while working with some of the most exciting vehicles on the planet.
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

          {/* Open Positions */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Open Positions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {openPositions.map((position, index) => (
                  <div key={index} className="border rounded-lg hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{position.title}</h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                              <Briefcase className="w-3 h-3 mr-1" />
                              {position.department}
                            </span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                              <MapPin className="w-3 h-3 mr-1" />
                              {position.location}
                            </span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {position.type}
                            </span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-200 text-gray-900 text-xs">
                              <DollarSign className="w-3 h-3 mr-1" />
                              {position.salary}
                            </span>
                          </div>
                        </div>
                        <button className="lg:ml-4 bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                          Apply Now
                        </button>
                      </div>

                      <p className="text-gray-600 mb-4">{position.description}</p>

                      <div>
                        <h4 className="font-semibold mb-2">Requirements:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {position.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start space-x-2">
                              <span className="text-[#4AC742] mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Benefits Package */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Benefits Package</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Health & Wellness</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Medical, dental, and vision insurance</li>
                    <li>• Health savings account (HSA)</li>
                    <li>• Wellness programs</li>
                    <li>• Gym membership reimbursement</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Time Off</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Paid time off (PTO)</li>
                    <li>• Paid holidays</li>
                    <li>• Sick leave</li>
                    <li>• Parental leave</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Financial</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• 401(k) with company match</li>
                    <li>• Performance bonuses</li>
                    <li>• Employee discounts</li>
                    <li>• Professional development fund</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Application Process */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Application Process</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Apply Online</h3>
                  <p className="text-sm text-gray-600">Submit your application and resume</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Phone Screen</h3>
                  <p className="text-sm text-gray-600">Initial conversation with HR</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Interview</h3>
                  <p className="text-sm text-gray-600">Meet with the hiring team</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">4</span>
                  </div>
                  <h3 className="font-semibold mb-2">Welcome</h3>
                  <p className="text-sm text-gray-600">Join the UGR team!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}