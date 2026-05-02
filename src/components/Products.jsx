import React from "react";
import { ArrowRight } from "lucide-react";

const Products = () => {
  const productsData = [
    {
      name: "Areca Leaf Plates",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900",
      description:
        "Natural, durable, and stylish plates perfect for events and food service.",
    },
    {
      name: "Biodegradable Cups",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900",
      description:
        "Eco-safe cups suitable for hot and cold beverages with premium finish.",
    },
    {
      name: "Wooden Cutlery Set",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900",
      description:
        "Strong disposable forks, spoons, and knives made from natural wood.",
    },
    {
      name: "Sugarcane Food Containers",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900",
      description:
        "Leak-resistant takeaway containers made from renewable bagasse.",
    },
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-2">
            Our Products
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Sustainable Products for Every Business
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our premium biodegradable tableware range designed for
            restaurants, wholesalers, retailers, and eco-conscious brands.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData.map((product, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              {/* Image */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  {product.description}
                </p>

                <button className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800 transition">
                  Inquiry Now <ArrowRight size={18} />
                </button>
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
            Request Bulk Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;