import { Link } from "react-router-dom";
import { CheckCircle, Package, Truck, MapPin, Calendar, Download, ArrowLeft } from "lucide-react";

export default function OrderConfirmationPage() {
  const orderNumber = "UGR-2024-001234";
  const orderDate = "January 15, 2024";
  const estimatedDelivery = "January 22-24, 2024";

  const orderItems = [
    {
      id: 1,
      name: "L51 Black Intake Manifold",
      price: 653.57,
      quantity: 1,
      image: "/black-intake-manifold-automotive-part.jpg",
    },
    {
      id: 2,
      name: "Performance Exhaust Header",
      price: 425.99,
      quantity: 2,
      image: "/performance-exhaust-header.jpg",
    },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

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
              <h1 className="text-xl font-semibold text-gray-900">Order Confirmation</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Info */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <Package className="w-5 h-5 text-[#4AC742]" />
                <span>Order Details</span>
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Order Number</p>
                    <p className="font-medium text-gray-900">{orderNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Order Date</p>
                    <p className="font-medium text-gray-900">{orderDate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className="bg-[#4AC742] text-white px-2 py-1 rounded text-sm">Processing</span>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <Truck className="w-5 h-5 text-[#4AC742]" />
                <span>Shipping Information</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Shipping Address</p>
                    <p className="text-sm text-gray-600">
                      John Doe
                      <br />
                      123 Main Street
                      <br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Estimated Delivery</p>
                    <p className="text-sm text-gray-600">{estimatedDelivery}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Truck className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Shipping Method</p>
                    <p className="text-sm text-gray-600">Standard Shipping (5-7 business days)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Items Ordered</h2>
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Shipping</span>
                  <span className="text-gray-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Tax</span>
                  <span className="text-gray-900">${tax.toFixed(2)}</span>
                </div>
                <hr className="border-gray-200 my-2" />
                <div className="flex justify-between font-bold text-lg text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition duration-200 flex items-center justify-center">
                <Download className="w-4 h-4 mr-2 text-gray-700" />
                <span className="text-gray-700">Download Receipt</span>
              </button>
              <Link to="/account/orders">
                <button className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition duration-200 flex items-center justify-center">
                  <span className="text-gray-700">Track Order</span>
                </button>
              </Link>
              <Link to="/products">
                <button className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200">
                  Continue Shopping
                </button>
              </Link>
            </div>

            {/* Next Steps */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">What's Next?</h2>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-[#4AC742] rounded-full mt-2 flex-shrink-0" />
                  <span>You'll receive an email confirmation shortly</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-[#4AC742] rounded-full mt-2 flex-shrink-0" />
                  <span>We'll send tracking information once your order ships</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-[#4AC742] rounded-full mt-2 flex-shrink-0" />
                  <span>Contact us if you have any questions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}