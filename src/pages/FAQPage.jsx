import { Link } from "react-router-dom";
import { Search, ArrowLeft, HelpCircle } from "lucide-react";

export default function FAQPage() {
  const faqCategories = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer:
            "Standard shipping takes 3-5 business days. Expedited shipping options are available at checkout for faster delivery.",
        },
        {
          question: "Do you ship internationally?",
          answer:
            "Yes, we ship to most countries worldwide. International shipping costs and delivery times vary by location.",
        },
        {
          question: "Can I change or cancel my order?",
          answer:
            "Orders can be modified or cancelled within 2 hours of placement. After that, please contact customer service for assistance.",
        },
      ],
    },
    {
      category: "Products & Compatibility",
      questions: [
        {
          question: "How do I know if a part fits my vehicle?",
          answer:
            "Each product page includes detailed compatibility information. You can also use our vehicle selector tool or contact our technical support team.",
        },
        {
          question: "Are UGR parts CARB compliant?",
          answer:
            "Many of our products are CARB compliant. Look for the CARB EO number on product pages or download the CARB EO stickers from our support section.",
        },
        {
          question: "Do you offer installation instructions?",
          answer:
            "Yes, detailed installation instructions are included with most products. Video tutorials are also available on our YouTube channel.",
        },
      ],
    },
    {
      category: "Warranty & Returns",
      questions: [
        {
          question: "What is your warranty policy?",
          answer:
            "We offer a 12-month warranty on all products covering defects in materials and workmanship. Racing use may void warranty unless specified.",
        },
        {
          question: "How do I return a product?",
          answer:
            "Contact customer service within 30 days of purchase for return authorization. Products must be in original condition and packaging.",
        },
        {
          question: "What if my part arrives damaged?",
          answer:
            "Contact us immediately with photos of the damage. We'll arrange for a replacement or refund at no cost to you.",
        },
      ],
    },
    {
      category: "Technical Support",
      questions: [
        {
          question: "Do you provide technical support?",
          answer:
            "Yes, our technical team is available Monday-Friday 8AM-6PM EST to help with installation questions and troubleshooting.",
        },
        {
          question: "Can you recommend parts for my build?",
          answer:
            "Our technical team can provide recommendations based on your goals, budget, and vehicle specifications. Contact us for personalized advice.",
        },
        {
          question: "Do you offer tuning services?",
          answer:
            "We work with a network of certified tuners nationwide. Contact us for tuner recommendations in your area.",
        },
      ],
    },
  ];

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
            <HelpCircle className="w-12 h-12" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">Frequently Asked Questions</h1>
              <p className="text-white/80 text-lg">Find answers to common questions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Search */}
          <div className="mb-8 border rounded-lg shadow-sm">
            <div className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search frequently asked questions..."
                  className="pl-10 w-full text-lg py-3 border-none focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                />
              </div>
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="border rounded-lg shadow-sm">
                <div className="p-6 bg-gray-50">
                  <h2 className="text-xl text-[#4AC742] font-semibold">{category.category}</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {category.questions.map((faq, questionIndex) => (
                      <div key={questionIndex} className="border-b last:border-b-0">
                        <button
                          className="w-full text-left py-3 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
                          onClick={(e) => {
                            e.preventDefault();
                            const content = e.target.nextElementSibling;
                            content.style.display = content.style.display === "block" ? "none" : "block";
                          }}
                        >
                          {faq.question}
                        </button>
                        <div className="text-gray-600 hidden" style={{ paddingBottom: "1rem" }}>
                          {faq.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Still Need Help */}
          <div className="mt-8 bg-gray-50 border rounded-lg shadow-sm">
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-4">Still Need Help?</h3>
              <p className="text-gray-600 mb-6">
                Can't find the answer you're looking for? Our customer service team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#4AC742] text-white px-4 py-2 rounded-md hover:bg-[#3D9F35] focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                  <Link to="/contact">Contact Support</Link>
                </button>
                <button className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4AC742]">
                  Email Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}