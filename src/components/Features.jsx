import React from "react";
import {
  Leaf,
  Boxes,
  Palette,
  Globe2,
} from "lucide-react";

const Features = () => {
  const featuresData = [
    {
      icon: <Leaf size={42} />,
      title: "Eco-Friendly Materials",
      description:
        "Made from biodegradable, compostable, and sustainable raw materials.",
    },
    {
      icon: <Boxes size={42} />,
      title: "Bulk Supply Capability",
      description:
        "Large-scale production capacity for wholesalers and B2B buyers.",
    },
    {
      icon: <Palette size={42} />,
      title: "Custom Branding",
      description:
        "Private labeling, logo printing, and custom packaging solutions.",
    },
    {
      icon: <Globe2 size={42} />,
      title: "Global Export",
      description:
        "Reliable shipping and export support for international markets.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-2">
            Why Choose Us
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Smart Sustainable Solutions
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            We help businesses grow with premium biodegradable tableware,
            reliable manufacturing, and world-class supply support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-green-700 mb-5">{item.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;