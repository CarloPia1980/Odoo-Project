import React from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, Menu, Star, Truck, Shield, Phone } from "lucide-react";
import HeroCarousel from "../components/HeroCarousel";
import valves from "../assets/automotive-valve-parts.jpg";
import exhaustsystems from "../assets/car-exhaust-system.png";
import wheelsandtires from "../assets/car-wheels-and-tires.jpg";
import engineparts from "../assets/car-engine-components.jpg";
import performanceExhaust from "../assets/black-intake-manifold-automotive-part.jpg";
import performanceExhaustHeader from "../assets/performance-exhaust-header.jpg";
import turboWastegate from "../assets/turbo-wastegate-valve.jpg";
import racingBrakePads from "../assets/racing-brake-pads-automotive.jpg";


const Category = [
  { id: 1, name: "Valves", noOfItems: "150+ items", image: valves},
  { id: 2, name: "Exhaust Systems", noOfItems: "80+ items", image: exhaustsystems },
  { id: 3, name: "Wheels & Tires", noOfItems: "200+ items", image: wheelsandtires },
  { id: 4, name: "Engine Parts", noOfItems: "300+ items", image: engineparts},
];

const featuredProducts = [
  {
      id: 1,
      name: "L51 Black Intake Manifold",
      price: "$653.57",
      originalPrice: "$720.00",
      image: performanceExhaust,
      rating: 4.8,
      reviews: 24,
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Performance Exhaust Header",
      price: "$425.99",
      originalPrice: "$499.99",
      image: performanceExhaustHeader,
      rating: 4.6,
      reviews: 18,
      badge: "New",
    },
    {
      id: 3,
      name: "Turbo Wastegate Valve",
      price: "$189.50",
      image: turboWastegate,
      rating: 4.9,
      reviews: 31,
      badge: "Popular",
    },
    {
      id: 4,
      name: "Racing Brake Pads Set",
      price: "$299.99",
      originalPrice: "$349.99",
      image: racingBrakePads,
      rating: 4.7,
      reviews: 42,
      badge: "Sale",
    },
];

export default function HomePage() {
  return (
    <div className="font-oswald min-h-screen bg-background">
      {/* Hero Carousel Section */}
      <HeroCarousel />

      <section className="py-8 lg:py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="flex items-center space-x-4 text-center md:text-left">
              <div className="w-12 h-12 bg-[#4AC742]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-[#4AC742]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Free Shipping</h3>
                <p className="text-sm text-gray-600">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-center md:text-left">
              <div className="w-12 h-12 bg-[#4AC742]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#4AC742]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Quality Guarantee</h3>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-center md:text-left">
              <div className="w-12 h-12 bg-[#4AC742]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#4AC742]" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Expert Support</h3>
                <p className="text-sm text-gray-600">24/7 customer service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Category Section */}
     <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Find the perfect parts for your vehicle from our extensive collection
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {Category.map((category, index) => (
              <Link
                key={index}
                to={`/category/${category.name.toLowerCase().replace(" ", "-")}`}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-4 lg:p-6 border-2 border-gray-200">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gray-200">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1 text-sm lg:text-base">{category.name}</h3>
                  <p className="text-gray-600 text-xs lg:text-sm">{category.noOfItems}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Top-rated automotive parts chosen by our experts
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-4 border-2 border-gray-200">
                  <div className="relative mb-4">
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-200">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {product.badge && (
                      <span className="absolute top-2 left-2 bg-[#4AC742] text-white px-2 py-1 rounded text-xs">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-800 text-sm lg:text-base line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating || 0) ? "text-yellow-400 fill-current" : "text-gray-400"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-600">({product.reviews || 0})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900 text-lg">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-600 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      className="w-full mt-3 bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200 text-sm"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}