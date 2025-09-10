import { Link } from "react-router-dom";
import { UserX, Shield, ArrowLeft, CheckCircle } from "lucide-react";

export default function DoNotSellPage() {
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
            <UserX className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Do Not Sell My Personal Information</h1>
              <p className="text-white/80 text-lg">California Consumer Privacy Act (CCPA) Rights</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* CCPA Overview */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Your California Privacy Rights</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Under the California Consumer Privacy Act (CCPA), California residents have the right to request that
                businesses not sell their personal information. Underground Performance respects your privacy rights and
                provides this easy opt-out process.
              </p>

              <div className="bg-[#4AC742]/5 p-6 rounded-lg mb-6">
                <h3 className="font-semibold mb-3 flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#4AC742]" />
                  <span>Important Notice</span>
                </h3>
                <p className="text-sm text-gray-600">
                  Underground Performance does not sell personal information to third parties for monetary
                  consideration. However, we may share certain information with service providers and partners as
                  described in our Privacy Policy. You can opt out of these data sharing practices using the form below.
                </p>
              </div>
            </div>
          </div>

          {/* What Information May Be Shared */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">What Information May Be Shared</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                While we don't "sell" personal information in the traditional sense, we may share certain categories of
                information with third parties for business purposes:
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>
                  • <strong>Identifiers:</strong> Name, email address, phone number
                </li>
                <li>
                  • <strong>Commercial Information:</strong> Purchase history, preferences
                </li>
                <li>
                  • <strong>Internet Activity:</strong> Website usage, browsing behavior
                </li>
                <li>
                  • <strong>Geolocation Data:</strong> General location information
                </li>
                <li>
                  • <strong>Inferences:</strong> Preferences and characteristics derived from your activity
                </li>
              </ul>
            </div>
          </div>

          {/* Opt-Out Form */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Submit Your Do Not Sell Request</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Complete the form below to opt out of the sale or sharing of your personal information. We will process
                your request within 15 business days.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="Your first name"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Your last name"
                      className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                    />
                  </div>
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
                  <p className="text-xs text-gray-600 mt-1">
                    This should be the email address associated with your UGR account
                  </p>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    type="text"
                    placeholder="(555) 123-4567"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    Address (Optional)
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="Street address for verification"
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Verification Required</h4>
                  <p className="text-sm text-gray-600">
                    To protect your privacy, we may need to verify your identity before processing this request. We may
                    contact you using the information provided above.
                  </p>
                </div>

                <div className="flex items-start space-x-3">
                  <input type="checkbox" id="confirm" className="mt-1" />
                  <label htmlFor="confirm" className="text-sm text-gray-700">
                    I confirm that I am a California resident and I want to opt out of the sale or sharing of my
                    personal information by Underground Performance.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                >
                  Submit Do Not Sell Request
                </button>
              </form>
            </div>
          </div>

          {/* Additional Rights */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Additional CCPA Rights</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">As a California resident, you also have the right to:</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>
                  • <strong>Know:</strong> Request information about the personal information we collect and how it's
                  used
                </li>
                <li>
                  • <strong>Delete:</strong> Request deletion of your personal information
                </li>
                <li>
                  • <strong>Non-Discrimination:</strong> Receive equal service and pricing regardless of exercising your
                  privacy rights
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                To exercise these rights, please contact us at privacy@ugr.com or call (555) 123-4567.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Questions or Concerns?</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                If you have questions about this process or your privacy rights, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Privacy Team:</strong> privacy@ugr.com
                </p>
                <p>
                  <strong>Phone:</strong> (555) 123-4567
                </p>
                <p>
                  <strong>Mail:</strong> Underground Performance, Attn: Privacy Officer, 123 Performance Blvd,
                  Charlotte, NC 28202
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}