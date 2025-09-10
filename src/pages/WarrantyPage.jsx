import { Link } from "react-router-dom";
import { Shield, Clock, FileText, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

export default function WarrantyPage() {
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
            <Shield className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Warranty & Parts</h1>
              <p className="text-white/80 text-lg">Quality guarantee on all UGR products</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Warranty Overview */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">UGR Warranty Coverage</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <Clock className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">12 Month Warranty</h3>
                  <p className="text-sm text-gray-600">Standard warranty on all performance parts</p>
                </div>
                <div className="text-center">
                  <FileText className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Easy Claims</h3>
                  <p className="text-sm text-gray-600">Simple online warranty claim process</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Quality Assured</h3>
                  <p className="text-sm text-gray-600">Defects in materials and workmanship covered</p>
                </div>
              </div>
            </div>
          </div>

          {/* Warranty Terms */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-[#4AC742]">What's Covered</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Manufacturing defects in materials</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Defects in workmanship</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Premature failure under normal use</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-[#4AC742] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Parts that fail to meet specifications</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border rounded-lg shadow-sm">
              <div className="p-6 bg-gray-50">
                <h2 className="font-semibold text-red-600">What's Not Covered</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Damage from misuse or abuse</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Normal wear and tear</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Improper installation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Racing or track use (unless specified)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Warranty Process */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">How to File a Warranty Claim</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Contact Us</h3>
                  <p className="text-sm text-gray-600">Email warranty@ugr.com with your order details</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Provide Info</h3>
                  <p className="text-sm text-gray-600">Send photos and description of the issue</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Review</h3>
                  <p className="text-sm text-gray-600">We'll review your claim within 2 business days</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#4AC742] font-bold">4</span>
                  </div>
                  <h3 className="font-semibold mb-2">Resolution</h3>
                  <p className="text-sm text-gray-600">Replacement or refund processed quickly</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button className="bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742] mr-4">
              File Warranty Claim
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
              <Link to="/contact">Contact Support</Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}