import { Link } from "react-router-dom";
import { Search, Package, Truck, CheckCircle, ArrowLeft } from "lucide-react";

export default function OrderStatusPage() {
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
            <Package className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Order Status Request</h1>
              <p className="text-white/80 text-lg">Track your UGR order</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Order Lookup Form */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Search className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Track Your Order</h2>
              </div>
            </div>
            <div className="p-6">
              <form className="space-y-6">
                <div>
                  <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-700">
                    Order Number
                  </label>
                  <input
                    id="orderNumber"
                    type="text"
                    placeholder="Enter your order number (e.g., UGR-123456)"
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
                    placeholder="Enter the email used for your order"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                >
                  <Search className="w-4 h-4 mr-2 inline" />
                  Track Order
                </button>
              </form>
            </div>
          </div>

          {/* Order Status Guide */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Order Status Guide</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <Package className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-900">Processing</h3>
                    <p className="text-sm text-blue-700">Your order is being prepared for shipment</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Truck className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-yellow-900">Shipped</h3>
                    <p className="text-sm text-yellow-700">Your order is on its way to you</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-900">Delivered</h3>
                    <p className="text-sm text-green-700">Your order has been delivered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Need Help?</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Can't find your order or need assistance? Our customer service team is here to help.
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Email:</strong> orders@ugr.com
                </p>
                <p>
                  <strong>Phone:</strong> (555) 123-4567
                </p>
                <p>
                  <strong>Hours:</strong> Monday - Friday, 8AM - 6PM EST
                </p>
              </div>
              <button
                className="mt-4 bg-transparent border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
              >
                <Link to="/contact">Contact Support</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}