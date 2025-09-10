import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Menu, Plus, Minus, Trash2, Tag } from "lucide-react";
import prod1 from "../assets/black-intake-manifold-automotive-part.jpg";
import prod2 from "../assets/performance-exhaust-header.jpg";
import prod3 from "../assets/turbo-wastegate-valve.jpg";


export default function OrderOverviewPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "L51 Black Intake Manifold",
      price: 653.57,
      originalPrice: 720.0,
      image: prod1,
      quantity: 1,
      inStock: true,
    },
    {
      id: 2,
      name: "Performance Exhaust Header",
      price: 425.99,
      originalPrice: 499.99,
      image: prod2,
      quantity: 2,
      inStock: true,
    },
    {
      id: 3,
      name: "Turbo Wastegate Valve",
      price: 189.5,
      image: prod3,
      quantity: 1,
      inStock: false,
    },
  ]);

  const [promoCode, setPromoCode] = useState("");

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter((item) => item.id !== id));
    } else {
      setCartItems(
        cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = cartItems.reduce((sum, item) => {
    if (item.originalPrice) {
      return sum + (item.originalPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);
  const shipping = subtotal > 100 ? 0 : 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/parts">
                <button className="p-2 hover:bg-gray-100 rounded-full transition duration-200">
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
              </Link>
              <h1 className="text-xl font-semibold text-gray-900">Shopping Cart</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some items to get started</p>
            <Link to="/parts">
              <button className="bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200">
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Cart Items ({cartItems.length})</h2>
                <button
                  className="border border-gray-300 px-2 py-1 rounded-md hover:bg-gray-50 transition duration-200 text-sm"
                >
                  Clear All
                </button>
              </div>

              {cartItems.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-gray-900 mb-1 line-clamp-2">{item.name}</h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-bold text-gray-900">${item.price.toFixed(2)}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-gray-600 line-through">
                            ${item.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {!item.inStock && (
                        <span className="bg-red-500 text-white px-2 py-1 rounded text-xs mb-2">Out of Stock</span>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border rounded-lg">
                          <button
                            className="p-2 hover:bg-gray-100 rounded-l-md transition duration-200 disabled:opacity-50"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3 text-gray-700" />
                          </button>
                          <span className="px-3 py-1 text-sm min-w-[2rem] text-center text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            className="p-2 hover:bg-gray-100 rounded-r-md transition duration-200 disabled:opacity-50"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={!item.inStock}
                          >
                            <Plus className="w-3 h-3 text-gray-700" />
                          </button>
                        </div>

                        <button
                          className="p-2 hover:bg-gray-100 rounded-md transition duration-200 text-red-500 hover:text-red-700"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              {/* Promo Code */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Promo Code</h3>
                <div className="flex space-x-2">
                  <input
                    className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#4AC742] focus:border-transparent"
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button className="border border-gray-300 px-3 py-2 rounded-md hover:bg-gray-50 transition duration-200">
                    <Tag className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Subtotal</span>
                    <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="text-gray-700">Savings</span>
                      <span className="text-gray-900">-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-700">Shipping</span>
                    <span className="text-gray-900">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Tax</span>
                    <span className="text-gray-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-bold text-lg text-gray-900">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link to="/checkout">
                    <button className="w-full bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200 text-sm font-medium">
                      Proceed to Checkout
                    </button>
                  </Link>
                  <Link to="/parts">
                    <button className="w-full border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition duration-200 text-sm font-medium">
                      Continue Shopping
                    </button>
                  </Link>
                </div>

                {shipping > 0 && (
                  <p className="text-xs text-gray-600 mt-3 text-center">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
