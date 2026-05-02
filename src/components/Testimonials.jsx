import React from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonialsData = [
    {
      name: "Michael Carter",
      company: "GreenMart Supplies",
      review:
        "Outstanding product quality and reliable bulk delivery. EcoWare Solutions has become our trusted long-term supplier.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
      rating: 5,
    },
    {
      name: "Sarah Lee",
      company: "Urban Dine Restaurants",
      review:
        "Our restaurant brand switched completely to EcoWare products. Premium finish, eco-friendly materials, and great service.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
      rating: 5,
    },
    {
      name: "Ahmed Khan",
      company: "Global Trade Exports",
      review:
        "Excellent custom branding support and smooth export process. Highly recommended for wholesale buyers.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-2">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Trusted by wholesalers, restaurants, and brands worldwide for
            quality products and dependable supply service.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              {/* Quote Icon */}
              <Quote className="text-green-700 mb-4" size={34} />

              {/* Review */}
              <p className="text-gray-600 leading-relaxed mb-6">
                "{item.review}"
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-green-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-green-800 transition duration-300"
          >
            Become Our Client
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;