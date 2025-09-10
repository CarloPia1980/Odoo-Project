import { Link, useParams } from "react-router-dom";
import { Search, ShoppingCart, Menu, ArrowLeft } from "lucide-react";

const getProducts = () => ({
  "1": {
    id: 1,
    name: "L51 Black Intake Manifold",
    price: "$653.57",
    originalPrice: "$720.00",
    images: ["/black-intake-manifold-automotive-part.jpg", "/placeholder.svg?key=intake1", "/placeholder.svg?key=intake2", "/placeholder.svg?key=intake3"],
    rating: 4.8,
    reviews: 24,
    badge: "Best Seller",
    category: "Engine Parts",
    brand: "Underground Performance",
    sku: "UGR-L51-BLK-001",
    inStock: true,
    stockCount: 12,
    description: "High-performance L51 Black Intake Manifold designed for maximum airflow and power gains. Precision-engineered from premium materials for durability and performance.",
    features: ["CNC-machined aluminum construction", "Black anodized finish", "Improved airflow design", "Direct bolt-on installation", "Includes all necessary hardware"],
    specifications: { Material: "6061-T6 Aluminum", Finish: "Black Anodized", Weight: "8.5 lbs", Compatibility: "L51 Engines", Warranty: "2 Years" },
    compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
  },
  "2": {
    id: 2,
    name: "Performance Exhaust Header",
    price: "$425.99",
    originalPrice: "$470.00",
    images: ["/performance-exhaust-header.jpg", "/placeholder.svg?key=exhaust1", "/placeholder.svg?key=exhaust2", "/placeholder.svg?key=exhaust3"],
    rating: 4.6,
    reviews: 15,
    badge: "New Arrival",
    category: "Exhaust Parts",
    brand: "Underground Performance",
    sku: "UGR-PEH-002",
    inStock: true,
    stockCount: 8,
    description: "High-performance Exhaust Header designed to enhance exhaust flow and increase horsepower. Crafted with durable stainless steel for long-lasting performance.",
    features: ["Stainless steel construction", "Optimized exhaust flow", "Bolt-on installation", "Corrosion-resistant coating", "Improved sound output"],
    specifications: { Material: "Stainless Steel", Finish: "Polished", Weight: "12.3 lbs", Compatibility: "L51 Engines", Warranty: "2 Years" },
    compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
  },
  "3": {
    id: 3,
    name: "Turbo Wastegate Valve",
    price: "$189.50",
    originalPrice: "$210.00",
    images: ["/turbo-wastegate-valve.jpg", "/placeholder.svg?key=wastegate1", "/placeholder.svg?key=wastegate2", "/placeholder.svg?key=wastegate3"],
    rating: 4.9,
    reviews: 30,
    badge: "Top Rated",
    category: "Turbo Parts",
    brand: "Underground Performance",
    sku: "UGR-TWV-003",
    inStock: true,
    stockCount: 20,
    description: "Precision-engineered Turbo Wastegate Valve for optimal boost control and turbo efficiency. Built with high-quality materials for reliability under extreme conditions.",
    features: ["High-strength alloy construction", "Adjustable boost pressure", "Easy installation", "Durable seals", "Enhanced turbo response"],
    specifications: { Material: "High-Strength Alloy", Finish: "Natural", Weight: "2.1 lbs", Compatibility: "L51 Engines", Warranty: "1 Year" },
    compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
  },
  "4": {
    id: 4,
    name: "High-Flow Air Filter",
    price: "$89.99",
    originalPrice: "$110.00",
    images: ["/high-flow-air-filter.jpg", "/placeholder.svg?key=airfilter1", "/placeholder.svg?key=airfilter2", "/placeholder.svg?key=airfilter3"],
    rating: 4.7,
    reviews: 18,
    badge: "On Sale",
    category: "Air Intake Parts",
    brand: "Underground Performance",
    sku: "UGR-HFAF-004",
    inStock: true,
    stockCount: 25,
    description: "High-Flow Air Filter designed to improve air intake efficiency and engine performance. Made with washable and reusable materials for cost savings.",
    features: ["Washable cotton media", "Increased airflow", "Easy drop-in installation", "Reusable design", "Improved fuel economy"],
    specifications: { Material: "Cotton Media", Finish: "Black", Weight: "1.5 lbs", Compatibility: "L51 Engines", Warranty: "1 Year" },
    compatibility: ["2015-2023 Audi RS3", "2018-2023 Audi TTRS", "2015-2020 VW Golf R (MK7/7.5)"],
  },
});

export default function CategoriesPage() {
  const { slug } = useParams();
  const products = getProducts();
  const allCategories = [
    { name: "Accessories", icon: "🔧", color: "bg-blue-100", count: "45+ items", slug: "accessories" },
    { name: "Air Intake Systems", icon: "🌪️", color: "bg-teal-100", count: "32+ items", slug: "air-intake", mappedTo: "Air Intake Parts" },
    { name: "Apparel & Merchandise", icon: "👕", color: "bg-green-100", count: "28+ items", slug: "apparel" },
    { name: "Automotive Fluids", icon: "🛢️", color: "bg-orange-100", count: "67+ items", slug: "fluids" },
    { name: "Electronic Accessories", icon: "📱", color: "bg-purple-100", count: "89+ items", slug: "electronics" },
    { name: "Engine", icon: "⚙️", color: "bg-gray-100", count: "156+ items", slug: "engine", mappedTo: "Engine Parts" },
    { name: "Exhaust Systems", icon: "🚗", color: "bg-yellow-100", count: "78+ items", slug: "exhaust", mappedTo: "Exhaust Parts" },
    { name: "Nitrous Systems", icon: "💨", color: "bg-blue-100", count: "23+ items", slug: "nitrous" },
    { name: "Safety Equipment", icon: "🛡️", color: "bg-red-100", count: "34+ items", slug: "safety" },
    { name: "Scale Toys", icon: "🏎️", color: "bg-pink-100", count: "12+ items", slug: "toys" },
    { name: "Suspension & Handling", icon: "🔩", color: "bg-indigo-100", count: "92+ items", slug: "suspension" },
    { name: "Wheels & Tires", icon: "🛞", color: "bg-gray-100", count: "134+ items", slug: "wheels" },
    { name: "Turbo Parts", icon: "💨", color: "bg-blue-100", count: "20+ items", slug: "turbo-parts" },
    { name: "Air Intake Parts", icon: "🌪️", color: "bg-teal-100", count: "25+ items", slug: "air-intake-parts" },
  ];

  // Filter products by category slug (mapped to product categories if applicable)
  const category = allCategories.find((cat) => cat.slug === slug);
  const filteredProducts = slug && category.mappedTo
    ? Object.values(products).filter((product) => product.category === category.mappedTo)
    : slug
    ? [] // Non-mapped categories show no products for now
    : [];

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
              <h1 className="text-xl font-semibold text-gray-900">
                {slug ? `${category.name}` : "Categories"}
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Categories or Products Grid */}
      <main className="container mx-auto px-4 py-6">
        {!slug ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allCategories.map((category, index) => (
              <Link
                key={index}
                to={`/category/${category.slug}`}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-6 text-center">
                  <div
                    className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">{category.name}</h3>
                  <p className="text-xs text-gray-600">{category.count}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-4 border rounded-lg">
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-200 mb-4">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.price}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-gray-600">No products found in this category.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}