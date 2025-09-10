import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Truck, Shield, Lock } from "lucide-react";
import prod1 from "../assets/black-intake-manifold-automotive-part.jpg";
import prod2 from "../assets/performance-exhaust-header.jpg";

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [shippingMethod, setShippingMethod] = useState("standard");

  const orderItems = [
    {
      id: 1,
      name: "L51 Black Intake Manifold",
      price: 653.57,
      quantity: 1,
      image: prod1,
    },
    {
      id: 2,
      name: "Performance Exhaust Header",
      price: 425.99,
      quantity: 2,
      image: prod2,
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
              <Link to="/cart">
                <button className="p-2 hover:bg-gray-100 rounded-full transition duration-200">
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Checkout</h1>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Lock className="w-4 h-4" />
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <span>Contact Information</span>
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className="text-sm font-medium text-gray-700">
                    Street Address
                  </label>
                  <input
                    id="address"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="123 Main Street"
                  />
                </div>
                <div>
                  <label htmlFor="address2" className="text-sm font-medium text-gray-700">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    id="address2"
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="Apt 4B"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className="text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      id="city"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className="text-sm font-medium text-gray-700">
                      State
                    </label>
                    <input
                      id="state"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label htmlFor="zip" className="text-sm font-medium text-gray-700">
                      ZIP Code
                    </label>
                    <input
                      id="zip"
                      className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                      placeholder="10001"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="billing-same" className="rounded border-gray-300" />
                  <label htmlFor="billing-same" className="text-sm text-gray-700">
                    Billing address is the same as shipping address
                  </label>
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <Truck className="w-5 h-5 text-[#4AC742]" />
                <span>Shipping Method</span>
              </h2>
              <div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <input
                      type="radio"
                      value="standard"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="w-4 h-4 text-[#4AC742] focus:ring-[#4AC742]"
                    />
                    <div className="flex-1">
                      <label htmlFor="standard" className="font-medium text-gray-900">
                        Standard Shipping
                      </label>
                      <p className="text-sm text-gray-600">5-7 business days</p>
                    </div>
                    <span className="font-medium text-gray-900">$15.99</span>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <input
                      type="radio"
                      value="express"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="w-4 h-4 text-[#4AC742] focus:ring-[#4AC742]"
                    />
                    <div className="flex-1">
                      <label htmlFor="express" className="font-medium text-gray-900">
                        Express Shipping
                      </label>
                      <p className="text-sm text-gray-600">2-3 business days</p>
                    </div>
                    <span className="font-medium text-gray-900">$29.99</span>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <input
                      type="radio"
                      value="overnight"
                      checked={shippingMethod === "overnight"}
                      onChange={() => setShippingMethod("overnight")}
                      className="w-4 h-4 text-[#4AC742] focus:ring-[#4AC742]"
                    />
                    <div className="flex-1">
                      <label htmlFor="overnight" className="font-medium text-gray-900">
                        Overnight Shipping
                      </label>
                      <p className="text-sm text-gray-600">Next business day</p>
                    </div>
                    <span className="font-medium text-gray-900">$49.99</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-[#4AC742]" />
                <span>Payment Method</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="w-4 h-4 text-[#4AC742] focus:ring-[#4AC742]"
                  />
                  <label htmlFor="card" className="text-gray-900">
                    Credit/Debit Card
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                    className="w-4 h-4 text-[#4AC742] focus:ring-[#4AC742]"
                  />
                  <label htmlFor="paypal" className="text-gray-900">
                    PayPal
                  </label>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4 mt-4">
                    <div>
                      <label htmlFor="cardNumber" className="text-sm font-medium text-gray-700">
                        Card Number
                      </label>
                      <input
                        id="cardNumber"
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="text-sm font-medium text-gray-700">
                          Expiry Date
                        </label>
                        <input
                          id="expiry"
                          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label htmlFor="cvv" className="text-sm font-medium text-gray-700">
                          CVV
                        </label>
                        <input
                          id="cvv"
                          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                          placeholder="123"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cardName" className="text-sm font-medium text-gray-700">
                        Name on Card
                      </label>
                      <input
                        id="cardName"
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</p>
                      <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <hr className="border-gray-200 my-4" />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-700">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-700">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-700">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <hr className="border-gray-200 my-4" />
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-900">Secure Checkout</span>
              </div>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• SSL encrypted payment processing</li>
                <li>• 30-day money-back guarantee</li>
                <li>• Secure data protection</li>
              </ul>
            </div>

            <Link to="/order-confirmation">
              <button className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200">
                Complete Order
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}