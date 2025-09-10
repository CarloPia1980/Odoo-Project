import React from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import prod1 from "../assets/black-intake-manifold-automotive-part.jpg";
import prod2 from "../assets/performance-exhaust-header.jpg";
import prod3 from "../assets/turbo-wastegate-valve.jpg";
import prod4 from "../assets/racing-brake-pads-automotive.jpg";
import { ArrowLeft } from "lucide-react";


const parts = [
  {
    id: 1,
    name: "L51 Black Intake Manifold",
    price: "$653.57",
    originalPrice: "$720.00",
    image: prod1,
    rating: 4.8,
    reviews: 24,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Performance Exhaust Header",
    price: "$425.99",
    originalPrice: "$499.99",
    image: prod2,
    rating: 4.6,
    reviews: 18,
    badge: "New",
  },
  {
    id: 3,
    name: "Turbo Wastegate Valve",
    price: "$189.50",
    image: prod3,
    rating: 4.9,
    reviews: 31,
    badge: "Popular",
  },
  {
    id: 4,
    name: "Racing Brake Pads Set",
    price: "$299.99",
    originalPrice: "$349.99",
    image: prod4,
    rating: 4.7,
    reviews: 42,
    badge: "Sale",
  },
];

export default function AvailablePartsPage() {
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
              <h1 className="text-xl font-semibold text-gray-900">Available Parts</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {parts.map((part) => (
            <Link key={part.id} to={`/products/${part.id}`} className="group">
              <div className="border rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-square overflow-hidden rounded-lg bg-gray-200 mb-4">
                  <img
                    src={part.image || "/placeholder.svg"}
                    alt={part.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-sm text-gray-900 mb-2 line-clamp-2">{part.name}</h3>
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < Math.floor(part.rating) ? "text-yellow-400 fill-current" : "text-gray-400"}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="font-bold text-gray-900">{part.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
