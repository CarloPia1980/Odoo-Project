import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Headphones,
  Wrench,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Shop",
      details: ["123 Performance Blvd", "Tuner City, TC 12345"],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["(555) 123-4567", "Mon-Fri: 9AM-6PM EST"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@undergroundperformance.com", "support@undergroundperformance.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "Sunday: Closed"],
    },
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: "General Inquiries",
      description: "Questions about products, orders, or our services",
      category: "general",
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Installation help, compatibility questions, or troubleshooting",
      category: "technical",
    },
    {
      icon: Wrench,
      title: "Custom Builds",
      description: "Discuss custom performance builds and specialized setups",
      category: "custom",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <button className="p-2 hover:bg-gray-100 rounded-full transition duration-200">
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Contact Us</h1>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-[#4AC742] text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Have questions about our products or need expert advice? We're here to help you achieve your performance
              goals.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Send Us a Message</h2>
                {/* Support Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {supportOptions.map((option, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.category === option.category ? "ring-2 ring-[#4AC742]" : ""
                      }`}
                      onClick={() => handleInputChange("category", option.category)}
                    >
                      <option.icon className="w-8 h-8 text-[#4AC742] mx-auto mb-2" />
                      <h3 className="font-semibold text-sm text-gray-900 mb-1">{option.title}</h3>
                      <p className="text-xs text-gray-600">{option.description}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="order-status">Order Status</option>
                      <option value="custom-build">Custom Build</option>
                      <option value="warranty">Warranty Claim</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="Tell us about your project, questions, or how we can help..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                  />
                </div>

                <button className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200 mt-4">
                  Send Message
                </button>

                <p className="text-sm text-gray-600 mt-2">
                  * Required fields. We typically respond within 24 hours during business days.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="border rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#4AC742]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-[#4AC742]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-sm text-gray-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* FAQ Link */}
              <div className="border rounded-lg p-6 text-center">
                <h3 className="font-semibold text-gray-900 mb-2">Need Quick Answers?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Check our FAQ section for common questions about installation, compatibility, and more.
                </p>
                <button className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition duration-200">
                  View FAQ
                </button>
              </div>

              {/* Emergency Support */}
              <div className="border border-orange-200 bg-orange-50 rounded-lg p-6">
                <h3 className="font-semibold text-orange-800 mb-2">Emergency Support</h3>
                <p className="text-sm text-orange-700 mb-3">
                  For urgent technical issues during installation or critical failures.
                </p>
                <button className="w-full border border-orange-300 text-orange-800 px-4 py-2 rounded-md hover:bg-orange-100 transition duration-200">
                  Call Emergency Line
                </button>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12">
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Visit Our Location</h2>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Interactive map would be displayed here</p>
                  <p className="text-sm text-gray-600 mt-2">123 Performance Blvd, Tuner City, TC 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}