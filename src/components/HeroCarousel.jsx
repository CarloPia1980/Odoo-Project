import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import performanceCoilovers from "../assets/performance-coilovers-suspension.jpg";
import turboWastegate from "../assets/turbo-wastegate-valve.jpg";
import blackIntakeManifold from "../assets/black-intake-manifold-automotive-part.jpg";
import performanceExhaustHeader from "../assets/performance-exhaust-header.jpg";

const heroSlides = [
  {
    id: 1,
    badge: "PERFORMANCE",
    title: "FLUIDS",
    subtitle: "Protect and perform.",
    imageURL: performanceCoilovers,
    primaryButton: "Shop Fluids",
    secondaryButton: "Learn More",
  },
  {
    id: 2,
    badge: "TURBO",
    title: "SYSTEMS",
    subtitle: "Unleash maximum power.",
    imageURL: turboWastegate,
    primaryButton: "Shop Turbos",
    secondaryButton: "View All",
  },
  {
    id: 3,
    badge: "ENGINE",
    title: "COMPONENTS",
    subtitle: "Built for performance.",
    imageURL: blackIntakeManifold,
    primaryButton: "Shop Parts",
    secondaryButton: "Browse",
  },
  {
    id: 4,
    badge: "EXHAUST",
    title: "HEADERS",
    subtitle: "Power and sound perfected.",
    imageURL: performanceExhaustHeader,
    primaryButton: "Shop Exhaust",
    secondaryButton: "Listen",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative bg-gray-900 py-8 lg:py-12 overflow-hidden font-oswald">
      <div className="container mx-auto px-4">
        <div className="relative">
          {/* Slides */}
          <div className="relative h-[350px] lg:h-[400px]">
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  index === currentSlide
                    ? "opacity-100 translate-x-0"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-full"
                    : "opacity-0 translate-x-full"
                }`}
              >
                <div className="relative h-full rounded-2xl overflow-hidden">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={slide.imageURL}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-12">
                    {/* Performance Badge */}
                    <div className="mb-4">
                      <span className="inline-block bg-[#4AC742] text-white px-4 py-2 rounded-md text-sm font-semibold uppercase tracking-wide">
                        {slide.badge}
                      </span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-4xl lg:text-6xl font-bold text-white mb-2 tracking-tight">{slide.title}</h1>

                    {/* Subtitle */}
                    <p className="text-lg lg:text-xl text-white/90 mb-6 max-w-md">{slide.subtitle}</p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/category/${slide.primaryButton.toLowerCase().replace(" ", "-")}`}
                        className="bg-[#4AC742] text-white px-6 py-3 rounded-md hover:bg-[#3D9F35] transition duration-200 text-sm font-medium"
                      >
                        {slide.primaryButton}
                      </Link>
                      <Link
                        to={`/category/${slide.secondaryButton.toLowerCase().replace(" ", "-")}`}
                        className="bg-white/10 border border-white/30 text-white px-6 py-3 rounded-md hover:bg-white/20 transition duration-200 text-sm font-medium"
                      >
                        {slide.secondaryButton}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 z-20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? "bg-[#4AC742] scale-110" : "bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}