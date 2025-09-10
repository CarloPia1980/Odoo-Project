import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  ArrowLeft,
  Star,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Plus,
  Minus,
} from "lucide-react";

import prod1 from "../assets/black-intake-manifold-automotive-part.jpg";
import prod2 from "../assets/performance-exhaust-header.jpg";
import prod3 from "../assets/turbo-wastegate-valve.jpg";
import prod4 from "../assets/racing-brake-pads-automotive.jpg";

const getProduct = (id) => {
  const products = {
    "1": {
      id: 1,
      name: "L51 Black Intake Manifold",
      price: "$653.57",
      originalPrice: "$720.00",
      images: [
        prod1,
        "/placeholder.svg?key=intake1",
        "/placeholder.svg?key=intake2",
        "/placeholder.svg?key=intake3",
      ],
      rating: 4.8,
      reviews: 24,
      badge: "Best Seller",
      category: "Engine Parts",
      brand: "Underground Performance",
      sku: "UGR-L51-BLK-001",
      inStock: true,
      stockCount: 12,
      description:
        "High-performance L51 Black Intake Manifold designed for maximum airflow and power gains. Precision-engineered from premium materials for durability and performance.",
      features: [
        "CNC-machined aluminum construction",
        "Black anodized finish",
        "Improved airflow design",
        "Direct bolt-on installation",
        "Includes all necessary hardware",
      ],
      specifications: {
        Material: "6061-T6 Aluminum",
        Finish: "Black Anodized",
        Weight: "8.5 lbs",
        Compatibility: "L51 Engines",
        Warranty: "2 Years",
      },
      compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
    },
    "2": {
      id: 2,
      name: "Performance Exhaust Header",
      price: "$425.99",
      originalPrice: "$470.00",
      images: [
        prod2,
        "/placeholder.svg?key=exhaust1",
        "/placeholder.svg?key=exhaust2",
        "/placeholder.svg?key=exhaust3",
      ],
      rating: 4.6,
      reviews: 15,
      badge: "New Arrival",
      category: "Exhaust Parts",
      brand: "Underground Performance",
      sku: "UGR-PEH-002",
      inStock: true,
      stockCount: 8,
      description:
        "High-performance Exhaust Header designed to enhance exhaust flow and increase horsepower. Crafted with durable stainless steel for long-lasting performance.",
      features: [
        "Stainless steel construction",
        "Optimized exhaust flow",
        "Bolt-on installation",
        "Corrosion-resistant coating",
        "Improved sound output",
      ],
      specifications: {
        Material: "Stainless Steel",
        Finish: "Polished",
        Weight: "12.3 lbs",
        Compatibility: "L51 Engines",
        Warranty: "2 Years",
      },
      compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
    },
    "3": {
      id: 3,
      name: "Turbo Wastegate Valve",
      price: "$189.50",
      originalPrice: "$210.00",
      images: [
        prod3,
        "/placeholder.svg?key=wastegate1",
        "/placeholder.svg?key=wastegate2",
        "/placeholder.svg?key=wastegate3",
      ],
      rating: 4.9,
      reviews: 30,
      badge: "Top Rated",
      category: "Turbo Parts",
      brand: "Underground Performance",
      sku: "UGR-TWV-003",
      inStock: true,
      stockCount: 20,
      description:
        "Precision-engineered Turbo Wastegate Valve for optimal boost control and turbo efficiency. Built with high-quality materials for reliability under extreme conditions.",
      features: [
        "High-strength alloy construction",
        "Adjustable boost pressure",
        "Easy installation",
        "Durable seals",
        "Enhanced turbo response",
      ],
      specifications: {
        Material: "High-Strength Alloy",
        Finish: "Natural",
        Weight: "2.1 lbs",
        Compatibility: "L51 Engines",
        Warranty: "1 Year",
      },
      compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
    },
    "4": {
      id: 4,
      name: "High-Flow Air Filter",
      price: "$89.99",
      originalPrice: "$110.00",
      images: [
        prod4,
        "/placeholder.svg?key=airfilter1",
        "/placeholder.svg?key=airfilter2",
        "/placeholder.svg?key=airfilter3",
      ],
      rating: 4.7,
      reviews: 18,
      badge: "On Sale",
      category: "Air Intake Parts",
      brand: "Underground Performance",
      sku: "UGR-HFAF-004",
      inStock: true,
      stockCount: 25,
      description:
        "High-Flow Air Filter designed to improve air intake efficiency and engine performance. Made with washable and reusable materials for cost savings.",
      features: [
        "Washable cotton media",
        "Increased airflow",
        "Easy drop-in installation",
        "Reusable design",
        "Improved fuel economy",
      ],
      specifications: {
        Material: "Cotton Media",
        Finish: "Black",
        Weight: "1.5 lbs",
        Compatibility: "L51 Engines",
        Warranty: "1 Year",
      },
      compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
    },
  };
  return products[id] || null;
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = getProduct(id);

  if (!product) {
    return <div className="min-h-screen bg-gray-50 text-center py-12 text-gray-900">Product not found</div>;
  }

  const relatedProducts = [
    {
      id: 2,
      name: "Performance Exhaust Header",
      price: "$425.99",
      image: prod2,
      rating: 4.6,
    },
    {
      id: 3,
      name: "Turbo Wastegate Valve",
      price: "$189.50",
      image: prod3,
      rating: 4.9,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/products">
                <button className="p-2 hover:bg-gray-100 rounded-full transition duration-200">
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
              </Link>
              <h1 className="text-lg font-semibold text-gray-900 truncate">Product Details</h1>
            </div>

          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-200">
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 ${
                    selectedImage === index ? "border-[#4AC742]" : "border-transparent"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#4AC742] text-white px-2 py-1 rounded text-sm">{product.badge}</span>
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-sm">{product.category}</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-600 mb-4">by {product.brand}</p>

              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-400"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-600 line-through">{product.originalPrice}</span>
                )}
              </div>

              <p className="text-gray-600 mb-6">{product.description}</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
              <span className="text-sm">
                {product.inStock ? `In Stock (${product.stockCount} available)` : "Out of Stock"}
              </span>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-gray-100 rounded-l-lg transition duration-200 disabled:opacity-50"
                  >
                    <Minus className="w-4 h-4 text-gray-700" />
                  </button>
                  <span className="px-4 py-2 min-w-[3rem] text-center text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    disabled={quantity >= product.stockCount}
                    className="p-2 hover:bg-gray-100 rounded-r-lg transition duration-200 disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="flex-1 bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] transition duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
                <button className="flex-1 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition duration-200 text-sm font-medium">
                  Buy Now
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <Truck className="w-5 h-5 text-[#4AC742]" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Free Shipping</p>
                  <p className="text-xs text-gray-600">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-[#4AC742]" />
                <div>
                  <p className="text-sm font-medium text-gray-900">2 Year Warranty</p>
                  <p className="text-xs text-gray-600">Full coverage</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw className="w-5 h-5 text-[#4AC742]" />
                <div>
                  <p className="text-sm font-medium text-gray-900">30-Day Returns</p>
                  <p className="text-xs text-gray-600">Easy returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <div className="border-b">
            <div className="flex space-x-4">
              <button
                className={`px-4 py-2 font-medium ${location.hash === "#description" ? "border-b-2 border-[#4AC742] text-gray-900" : "text-gray-600"}`}
                onClick={() => window.location.hash = "description"}
              >
                Description
              </button>
              <button
                className={`px-4 py-2 font-medium ${location.hash === "#specifications" ? "border-b-2 border-[#4AC742] text-gray-900" : "text-gray-600"}`}
                onClick={() => window.location.hash = "specifications"}
              >
                Specifications
              </button>
              <button
                className={`px-4 py-2 font-medium ${location.hash === "#compatibility" ? "border-b-2 border-[#4AC742] text-gray-900" : "text-gray-600"}`}
                onClick={() => window.location.hash = "compatibility"}
              >
                Compatibility
              </button>
              <button
                className={`px-4 py-2 font-medium ${location.hash === "#reviews" ? "border-b-2 border-[#4AC742] text-gray-900" : "text-gray-600"}`}
                onClick={() => window.location.hash = "reviews"}
              >
                Reviews
              </button>
            </div>
          </div>
          <div className="mt-6">
            {location.hash === "#description" && (
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Description</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>
                <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-[#4AC742] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {location.hash === "#specifications" && (
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-900">{key}:</span>
                      <span className="text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {location.hash === "#compatibility" && (
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Compatibility</h3>
                <div className="space-y-2">
                  {product.compatibility.map((vehicle, index) => (
                    <div key={index} className="flex items-center space-x-2 py-2 border-b border-gray-200">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600">{vehicle}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {location.hash === "#reviews" && (
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Reviews</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="font-medium text-gray-900">John D.</span>
                      <span className="text-sm text-gray-600">Verified Purchase</span>
                    </div>
                    <p className="text-gray-600">
                      "Excellent quality intake manifold. Installation was straightforward and the performance gains
                      are noticeable. Highly recommended!"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} to={`/products/${relatedProduct.id}`}>
                <div className="border rounded-lg group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-200">
                    <img
                      src={relatedProduct.image || "/placeholder.svg"}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-sm text-gray-900 mb-2 line-clamp-2">{relatedProduct.name}</h4>
                    <div className="flex items-center space-x-1 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(relatedProduct.rating)
                                ? "text-yellow-400 fill-current"
                                : "text-gray-400"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="font-bold text-gray-900">{relatedProduct.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}