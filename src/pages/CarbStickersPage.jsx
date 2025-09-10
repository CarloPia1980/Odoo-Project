import { Link } from "react-router-dom";
import { Download, Search, FileText, ArrowLeft, CheckCircle } from "lucide-react";

export default function CarbStickersPage() {
  const carbProducts = [
    {
      name: "UGR Twin Turbo Kit - Lamborghini Huracan",
      eoNumber: "D-488-81",
      partNumber: "UGR-HURACAN-TT-V1",
      year: "2015-2023",
      status: "Active",
    },
    {
      name: "UGR Stage 2 Turbo Kit - Audi R8",
      eoNumber: "D-488-82",
      partNumber: "UGR-R8-S2-V2",
      year: "2016-2023",
      status: "Active",
    },
    {
      name: "UGR Performance Exhaust - McLaren 720S",
      eoNumber: "D-488-83",
      partNumber: "UGR-720S-EXH-V1",
      year: "2017-2023",
      status: "Active",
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
            <FileText className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">CARB EO Stickers</h1>
              <p className="text-white/80 text-lg">Download CARB Executive Order certificates</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Info Section */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">About CARB Compliance</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                The California Air Resources Board (CARB) requires aftermarket parts that affect emissions to have an
                Executive Order (EO) number. UGR products with CARB EO numbers are legal for street use in California
                and other states that follow CARB regulations.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <CheckCircle className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Street Legal</h3>
                  <p className="text-sm text-gray-600">CARB compliant parts are legal for street use</p>
                </div>
                <div className="text-center">
                  <FileText className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Official Documentation</h3>
                  <p className="text-sm text-gray-600">Download official CARB EO certificates</p>
                </div>
                <div className="text-center">
                  <Download className="w-12 h-12 text-[#4AC742] mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Easy Access</h3>
                  <p className="text-sm text-gray-600">Instant download of all documentation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Search className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Find CARB EO Stickers</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="partNumber" className="block text-sm font-medium text-gray-700">
                    Part Number
                  </label>
                  <input
                    id="partNumber"
                    type="text"
                    placeholder="Enter UGR part number"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>
                <div>
                  <label htmlFor="eoNumber" className="block text-sm font-medium text-gray-700">
                    EO Number
                  </label>
                  <input
                    id="eoNumber"
                    type="text"
                    placeholder="Enter CARB EO number"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  >
                    <Search className="w-4 h-4 mr-2 inline" />
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARB Products List */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">CARB Compliant Products</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {carbProducts.map((product, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-100 transition-colors">
                    <div className="grid md:grid-cols-4 gap-4 items-center">
                      <div className="md:col-span-2">
                        <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>
                            <strong>Part Number:</strong> {product.partNumber}
                          </p>
                          <p>
                            <strong>Model Year:</strong> {product.year}
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs mb-2">
                          EO: {product.eoNumber}
                        </span>
                        <div>
                          <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                            {product.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button
                          className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                        >
                          <Download className="w-4 h-4 mr-2 inline" />
                          Download EO
                        </button>
                        <button
                          className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 border rounded-lg shadow-sm bg-[#4AC742]/5">
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Need Help Finding Your EO Number?</h3>
              <p className="text-gray-600 mb-6">
                Can't find the CARB EO documentation for your UGR product? Contact our technical support team.
              </p>
              <button className="bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                <Link to="/contact">Contact Technical Support</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}