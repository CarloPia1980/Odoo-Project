import { Link } from "react-router-dom";
import { FileText, Scale, Shield, ArrowLeft } from "lucide-react";

export default function TermsOfServicePage() {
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
              <h1 className="text-3xl lg:text-4xl font-bold">Terms of Service</h1>
              <p className="text-white/80 text-lg">Legal terms and conditions for using our services</p>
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
              <h2 className="font-semibold">Agreement to Terms</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">
                These Terms of Service ("Terms") govern your use of Underground Performance's website and services. By
                accessing or using our website, making a purchase, or using our services, you agree to be bound by these
                Terms. If you do not agree to these Terms, please do not use our services.
              </p>
            </div>
          </div>

          {/* Use of Services */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Shield className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Use of Our Services</h2>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-3">Permitted Use</h3>
                <p className="text-gray-600 mb-3">You may use our website and services to:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Browse and purchase automotive performance parts</li>
                  <li>• Access product information and technical resources</li>
                  <li>• Contact customer support</li>
                  <li>• Create an account and manage your orders</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Prohibited Use</h3>
                <p className="text-gray-600 mb-3">You may not:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use our services for any illegal or unauthorized purpose</li>
                  <li>• Violate any laws or regulations</li>
                  <li>• Transmit viruses, malware, or other harmful code</li>
                  <li>• Attempt to gain unauthorized access to our systems</li>
                  <li>• Interfere with or disrupt our services</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Products and Orders */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Products and Orders</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-3">Product Information</h3>
                <p className="text-gray-600">
                  We strive to provide accurate product descriptions, specifications, and pricing. However, we do not
                  warrant that product descriptions or other content is accurate, complete, reliable, or error-free.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Order Acceptance</h3>
                <p className="text-gray-600">
                  All orders are subject to acceptance by Underground Performance. We reserve the right to refuse or
                  cancel any order for any reason, including but not limited to product availability, errors in product
                  or pricing information, or suspected fraudulent activity.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Pricing and Payment</h3>
                <p className="text-gray-600">
                  Prices are subject to change without notice. Payment is due at the time of order placement. We accept
                  major credit cards and other payment methods as indicated on our website.
                </p>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Intellectual Property Rights</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                The content on our website, including but not limited to text, graphics, logos, images, and software, is
                the property of Underground Performance and is protected by copyright, trademark, and other intellectual
                property laws.
              </p>
              <p className="text-gray-600">
                You may not reproduce, distribute, modify, or create derivative works of our content without our express
                written permission.
              </p>
            </div>
          </div>

          {/* Warranties and Disclaimers */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Warranties and Disclaimers</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-3">Product Warranties</h3>
                <p className="text-gray-600">
                  Our products are covered by the warranty terms specified in our Warranty Policy. Warranty coverage
                  varies by product and is subject to the terms and conditions outlined in that policy.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Disclaimer of Warranties</h3>
                <p className="text-gray-600">
                  Except as expressly stated in our warranty policy, our products and services are provided "as is"
                  without warranties of any kind, either express or implied, including but not limited to implied
                  warranties of merchantability and fitness for a particular purpose.
                </p>
              </div>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <div className="flex items-center space-x-2">
                <Scale className="w-6 h-6 text-[#4AC742]" />
                <h2 className="font-semibold">Limitation of Liability</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                To the maximum extent permitted by law, Underground Performance shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages, including but not limited to loss of profits,
                data, or use, arising out of or relating to your use of our products or services.
              </p>
              <p className="text-gray-600">
                Our total liability for any claim arising out of or relating to these Terms or our products and services
                shall not exceed the amount you paid for the specific product or service giving rise to the claim.
              </p>
            </div>
          </div>

          {/* Indemnification */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Indemnification</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">
                You agree to indemnify, defend, and hold harmless Underground Performance and its officers, directors,
                employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising
                out of or relating to your use of our products or services, your violation of these Terms, or your
                violation of any rights of another.
              </p>
            </div>
          </div>

          {/* Governing Law */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Governing Law and Jurisdiction</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">
                These Terms shall be governed by and construed in accordance with the laws of the State of North
                Carolina, without regard to its conflict of law provisions. Any disputes arising under these Terms shall
                be subject to the exclusive jurisdiction of the courts located in Charlotte, North Carolina.
              </p>
            </div>
          </div>

          {/* Changes to Terms */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Changes to Terms</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon
                posting on our website. Your continued use of our services after any changes constitutes acceptance of
                the new Terms.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border rounded-lg shadow-sm">
            <div className="p-6 bg-gray-50">
              <h2 className="font-semibold">Contact Information</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Email:</strong> legal@ugr.com
                </p>
                <p>
                  <strong>Phone:</strong> (555) 123-4567
                </p>
                <p>
                  <strong>Address:</strong> Underground Performance, 123 Performance Blvd, Charlotte, NC 28202
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}