import { Link } from "react-router-dom";
import { Truck, RotateCcw, ArrowLeft, Shield } from "lucide-react";

export default function ShippingReturnPolicyPage() {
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
            <Truck className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Shipping & Return Policy</h1>
              <p className="text-white/80 text-lg">
                Everything you need to know about shipping and returns
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Shipping Policy */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Truck className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Shipping Policy</h2>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Shipping Options</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Standard Shipping</h4>
                    <p className="text-sm text-gray-600 mb-2">3-5 business days</p>
                    <p className="text-sm">Free on orders over $100</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Expedited Shipping</h4>
                    <p className="text-sm text-gray-600 mb-2">2-3 business days</p>
                    <p className="text-sm">$15.99 flat rate</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Overnight Shipping</h4>
                    <p className="text-sm text-gray-600 mb-2">1 business day</p>
                    <p className="text-sm">$29.99 flat rate</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Processing Time</h3>
                <p className="text-gray-600">
                  Orders are typically processed within 1-2 business days. Custom or special order items may require
                  additional processing time, which will be communicated at the time of purchase.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">International Shipping</h3>
                <p className="text-gray-600 mb-3">
                  We ship to most countries worldwide. International shipping costs and delivery times vary by
                  destination.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Customers are responsible for any customs duties or taxes</li>
                  <li>• Delivery times: 7-21 business days depending on location</li>
                  <li>• Tracking information provided for all international shipments</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Return Policy */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Return Policy</h2>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-3">30-Day Return Window</h3>
                <p className="text-gray-600">
                  We accept returns within 30 days of delivery for most items. Products must be in original condition
                  with all packaging and documentation included.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Return Process</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-[#4AC742] font-bold">1</span>
                    </div>
                    <h4 className="font-semibold mb-2">Contact Us</h4>
                    <p className="text-sm text-gray-600">Email returns@ugr.com for authorization</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-[#4AC742] font-bold">2</span>
                    </div>
                    <h4 className="font-semibold mb-2">Get RMA</h4>
                    <p className="text-sm text-gray-600">Receive return authorization number</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-[#4AC742] font-bold">3</span>
                    </div>
                    <h4 className="font-semibold mb-2">Ship Item</h4>
                    <p className="text-sm text-gray-600">Package and ship with RMA number</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-[#4AC742] font-bold">4</span>
                    </div>
                    <h4 className="font-semibold mb-2">Get Refund</h4>
                    <p className="text-sm text-gray-600">Refund processed within 5-7 days</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Non-Returnable Items</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Custom or special order items</li>
                  <li>• Items damaged by installation or use</li>
                  <li>• Electrical components that have been installed</li>
                  <li>• Items without original packaging</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Damaged Items */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Damaged or Defective Items</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                If you receive a damaged or defective item, please contact us immediately at support@ugr.com with photos
                of the damage. We will arrange for a replacement or full refund at no cost to you.
              </p>
              <div className="bg-[#4AC742]/5 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Important:</strong> Please inspect all items upon delivery and report any damage within 48
                  hours of receipt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}