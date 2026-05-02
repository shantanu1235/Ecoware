import React from "react";
import About1 from '../assets/About.jpeg'
import { Target, ShieldCheck, Leaf } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={About1}
            alt="Eco friendly products"
            className="rounded-2xl shadow-xl w-full max-w-xl object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-2">
            About Us
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Building a Greener Future for Businesses
          </h2>

          <p className="text-gray-600 leading-relaxed mb-5">
            EcoWare Solutions is a trusted manufacturer of sustainable and
            biodegradable tableware created for restaurants, wholesalers,
            retailers, and eco-conscious brands.
          </p>

          <p className="text-gray-600 leading-relaxed mb-8">
            We combine premium product quality, scalable manufacturing, and
            innovative packaging solutions to help businesses reduce plastic
            waste while maintaining strong brand presentation.
          </p>

          {/* Highlights */}
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                <Target size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Our Mission
                </h3>
                <p className="text-gray-600 text-sm">
                  Make sustainable packaging affordable and accessible globally.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Trusted Quality
                </h3>
                <p className="text-gray-600 text-sm">
                  Strict quality standards with reliable production processes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                <Leaf size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Sustainable Impact
                </h3>
                <p className="text-gray-600 text-sm">
                  Helping brands move toward eco-friendly operations.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#products"
            className="inline-block mt-8 bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition duration-300"
          >
            Explore Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;