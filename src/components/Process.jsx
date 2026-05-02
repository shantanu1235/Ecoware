import React from "react";
import {
  ClipboardCheck,
  Palette,
  Factory,
  ShieldCheck,
  Truck,
} from "lucide-react";

const Process = () => {
  const processSteps = [
    {
      icon: <ClipboardCheck size={34} />,
      title: "Requirement Analysis",
      description:
        "We understand your product needs, quantity goals, and branding requirements.",
    },
    {
      icon: <Palette size={34} />,
      title: "Product Customization",
      description:
        "Custom sizes, packaging, logo printing, and private label solutions.",
    },
    {
      icon: <Factory size={34} />,
      title: "Manufacturing",
      description:
        "Efficient large-scale production using sustainable raw materials.",
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Quality Check",
      description:
        "Every batch passes strict inspections for durability and hygiene.",
    },
    {
      icon: <Truck size={34} />,
      title: "Delivery",
      description:
        "Safe packaging and timely dispatch for domestic and global shipping.",
    },
  ];

  return (
    <section id="process" className="py-20 bg-green-700 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-widest font-semibold text-green-100 mb-2">
            How We Work
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Simple & Efficient Process
          </h2>

          <p className="max-w-2xl mx-auto text-green-100">
            From requirement planning to final delivery, we ensure a smooth,
            transparent, and quality-driven experience for every client.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition duration-300"
            >
              {/* Step Number */}
              <div className="w-10 h-10 mx-auto mb-4 rounded-full bg-white text-green-700 font-bold flex items-center justify-center">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4 text-white">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-green-100 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-white text-green-700 px-7 py-3 rounded-lg font-semibold hover:bg-green-100 transition duration-300"
          >
            Start Your Order
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;