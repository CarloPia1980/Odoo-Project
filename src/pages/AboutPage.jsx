import { Link } from "react-router-dom";
import { ArrowLeft, Users, Award, Wrench, Target, Heart, Zap } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Years in Business", value: "15+", icon: Award },
    { label: "Happy Customers", value: "10K+", icon: Users },
    { label: "Parts Installed", value: "50K+", icon: Wrench },
    { label: "Performance Gains", value: "∞", icon: Zap },
  ];

  const team = [
    {
      name: "Mike Rodriguez",
      role: "Founder & CEO",
      bio: "20+ years in automotive performance with a passion for pushing limits.",
      image: "/placeholder.svg?key=mike",
    },
    {
      name: "Sarah Chen",
      role: "Head of Engineering",
      bio: "Former race engineer turned performance parts specialist.",
      image: "/placeholder.svg?key=sarah",
    },
    {
      name: "David Thompson",
      role: "Customer Success",
      bio: "Dedicated to ensuring every customer gets the perfect setup.",
      image: "/placeholder.svg?key=david",
    },
    {
      name: "Alex Johnson",
      role: "Performance Tuner",
      bio: "Master tuner with expertise in all major automotive platforms.",
      image: "/placeholder.svg?key=alex",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Performance First",
      description: "Every part we sell is tested and proven to deliver real performance gains.",
    },
    {
      icon: Heart,
      title: "Customer Obsessed",
      description: "Your success on the track or street is our ultimate measure of success.",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "We stand behind every product with comprehensive warranties and support.",
    },
  ];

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
              <h1 className="text-xl font-semibold text-gray-900">About Us</h1>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-[#4AC742] text-white py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <img
              src="../src/assets/ugrlogo.svg"
              alt="Underground Performance"
              className="h-16 w-auto mx-auto mb-6 brightness-0 invert"
            />
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Underground Performance</h2>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Pushing the boundaries of automotive performance since 2009
            </p>
            <span className="bg-white text-[#4AC742] px-6 py-2 rounded text-lg">Trusted by Enthusiasts Worldwide</span>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-[#4AC742]" />
                  </div>
                  <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h3>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Founded in 2009 by automotive enthusiast Mike Rodriguez, Underground Performance began as a small
                    garage operation with a simple mission: to provide fellow car enthusiasts with the highest quality
                    performance parts and expert knowledge.
                  </p>
                  <p>
                    What started as a passion project quickly grew into one of the most trusted names in automotive
                    performance. Our commitment to quality, innovation, and customer service has earned us the loyalty
                    of thousands of customers worldwide.
                  </p>
                  <p>
                    Today, we continue to push the boundaries of what's possible, working directly with manufacturers to
                    develop cutting-edge performance solutions that deliver real-world results.
                  </p>
                </div>
              </div>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <img
                  src="../src/assets/automotive-workshop-with-performance-cars.jpg"
                  alt="Underground Performance Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-gray-50/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These core principles guide everything we do and every decision we make.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="border rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-[#4AC742]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-[#4AC742]" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The passionate experts behind Underground Performance
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="border rounded-lg p-4 text-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                  <p className="text-sm text-[#4AC742] mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-[#4AC742] text-white">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Unleash Your Car's Potential?</h3>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Join thousands of satisfied customers who trust Underground Performance for their automotive needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/available-parts">
                <button className="bg-white text-[#4AC742] px-6 py-3 rounded-md hover:bg-gray-100 transition duration-200 text-sm font-medium">
                  Shop Performance Parts
                </button>
              </Link>
              <Link to="/contact">
                <button className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-[#4AC742] transition duration-200 text-sm font-medium">
                  Get Expert Advice
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}