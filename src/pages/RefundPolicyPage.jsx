import { Link } from "react-router-dom";
import { DollarSign, Clock, CheckCircle, ArrowLeft, AlertCircle } from "lucide-react";

export default function RefundPolicyPage() {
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
            <DollarSign className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Refund Policy</h1>
              <p className="text-white/80 text-lg">Our commitment to customer satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Refund Policy Overview</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Underground Performance stands behind the quality of our products and is committed to customer
                satisfaction. This refund policy outlines the conditions and process for requesting refunds on your
                purchases.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Clock className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">30-Day Window</h3>
                  <p className="text-sm text-gray-600">Request refunds within 30 days of delivery</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Original Condition</h3>
                  <p className="text-sm text-gray-600">Items must be unused and in original packaging</p>
                </div>
                <div className="text-center">
                  <DollarSign className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Full Refund</h3>
                  <p className="text-sm text-gray-600">Receive full purchase price back</p>
                </div>
              </div>
            </div>
          </div>

          {/* Refund Eligibility */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-[#4AC742]">Eligible for Refund</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Items in original, unused condition</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">All original packaging and documentation included</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Refund requested within 30 days of delivery</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Defective or damaged items (any time)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Items that don't match description</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-red-600">Not Eligible for Refund</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Custom or special order items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Items damaged by installation or use</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Electrical components that have been installed</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Items without original packaging</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Refund requests after 30 days (except defects)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Refund Process */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">How to Request a Refund</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-5 gap-4 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#4AC742] font-bold">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Contact Us</h4>
                  <p className="text-sm text-gray-600">Email refunds@ugr.com with your order details</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#4AC742] font-bold">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">Get Authorization</h4>
                  <p className="text-sm text-gray-600">Receive return authorization and instructions</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#4AC742] font-bold">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Ship Item</h4>
                  <p className="text-sm text-gray-600">Package and ship item back to us</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#4AC742] font-bold">4</span>
                  </div>
                  <h4 className="font-semibold mb-2">Inspection</h4>
                  <p className="text-sm text-gray-600">We inspect the returned item</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#4AC742] font-bold">5</span>
                  </div>
                  <h4 className="font-semibold mb-2">Refund Issued</h4>
                  <p className="text-sm text-gray-600">Refund processed to original payment method</p>
                </div>
              </div>

              <div className="bg-[#4AC742]/5 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Required Information</h4>
                <p className="text-sm text-gray-600">
                  When contacting us for a refund, please include: Order number, reason for return, photos if
                  applicable, and your preferred resolution.
                </p>
              </div>
            </div>
          </div>

          {/* Refund Timeline */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Refund Timeline</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-[#4AC742]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#4AC742] text-sm font-bold">1-2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Business Days</h4>
                    <p className="text-sm text-gray-600">Response to refund request</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-[#4AC742]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#4AC742] text-sm font-bold">2-3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Business Days</h4>
                    <p className="text-sm text-gray-600">Item inspection after receipt</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-[#4AC742]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#4AC742] text-sm font-bold">5-7</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Business Days</h4>
                    <p className="text-sm text-gray-600">Refund processing to original payment method</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Costs */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Shipping Costs</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-[#4AC742]">We Pay Return Shipping</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Defective or damaged items</li>
                    <li>• Items that don't match description</li>
                    <li>• Our error in fulfillment</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-red-600">Customer Pays Return Shipping</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Change of mind returns</li>
                    <li>• Ordered wrong item</li>
                    <li>• No longer needed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}