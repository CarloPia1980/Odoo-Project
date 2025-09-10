import { Link } from "react-router-dom";
import { Shield, Eye, Lock, ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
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
              <h1 className="text-3xl lg:text-4xl font-bold">Privacy Policy</h1>
              <p className="text-white/80 text-lg">How we protect and use your information</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="text-gray-600">
              <strong>Last updated:</strong> January 1, 2025
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Introduction</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">
                Underground Performance ("UGR," "we," "us," or "our") respects your privacy and is committed to
                protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you visit our website or make a purchase from us.
              </p>
            </div>
          </div>

          {/* Information We Collect */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Eye className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Information We Collect</h2>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Personal Information</h3>
                <p className="text-gray-600 mb-3">
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Create an account or make a purchase</li>
                  <li>• Subscribe to our newsletter</li>
                  <li>• Contact us for support</li>
                  <li>• Participate in surveys or promotions</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Automatically Collected Information</h3>
                <p className="text-gray-600 mb-3">
                  When you visit our website, we may automatically collect certain information, including:
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• IP address and browser information</li>
                  <li>• Device and operating system details</li>
                  <li>• Pages visited and time spent on our site</li>
                  <li>• Referring website information</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">How We Use Your Information</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">We use the information we collect to:</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Process and fulfill your orders</li>
                <li>• Provide customer service and technical support</li>
                <li>• Send you important updates about your orders</li>
                <li>• Improve our website and services</li>
                <li>• Send marketing communications (with your consent)</li>
                <li>• Prevent fraud and ensure security</li>
                <li>• Comply with legal obligations</li>
              </ul>
            </div>
          </div>

          {/* Information Sharing */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Information Sharing and Disclosure</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600">
                We do not sell, trade, or otherwise transfer your personal information to third parties except in the
                following circumstances:
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>
                  • <strong>Service Providers:</strong> We may share information with trusted third-party service
                  providers who assist us in operating our website and conducting business
                </li>
                <li>
                  • <strong>Legal Requirements:</strong> We may disclose information when required by law or to protect
                  our rights and safety
                </li>
                <li>
                  • <strong>Business Transfers:</strong> Information may be transferred in connection with a merger,
                  acquisition, or sale of assets
                </li>
              </ul>
            </div>
          </div>

          {/* Data Security */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Lock className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Data Security</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                We implement appropriate technical and organizational security measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• SSL encryption for data transmission</li>
                <li>• Secure servers and databases</li>
                <li>• Regular security assessments</li>
                <li>• Limited access to personal information</li>
              </ul>
            </div>
          </div>

          {/* Your Rights */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Your Rights and Choices</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">You have the right to:</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Access and update your personal information</li>
                <li>• Request deletion of your personal information</li>
                <li>• Opt out of marketing communications</li>
                <li>• Request a copy of your personal information</li>
                <li>• Object to certain processing of your information</li>
              </ul>
              <p className="text-gray-600 mt-4">
                To exercise these rights, please contact us at privacy@ugr.com.
              </p>
            </div>
          </div>

          {/* Cookies */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Cookies and Tracking Technologies</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                We use cookies and similar tracking technologies to enhance your browsing experience, analyze website
                traffic, and personalize content. You can control cookie settings through your browser preferences.
              </p>
              <div className="bg-[#4AC742]/5 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Note:</strong> Disabling cookies may affect the functionality of our website.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Contact Us</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Email:</strong> privacy@ugr.com
                </p>
                <p>
                  <strong>Phone:</strong> (555) 123-4567
                </p>
                <p>
                  <strong>Address:</strong> 123 Performance Blvd, Charlotte, NC 28202
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}