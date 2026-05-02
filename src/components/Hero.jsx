import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-linear-to-r from-green-700 to-green-500 text-white min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <p className="uppercase tracking-widest text-green-100 mb-3">
            Sustainable & Biodegradable Tableware
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Premium Eco-Friendly Tableware for Modern Businesses
          </h1>

          <p className="text-lg text-green-50 mb-8 leading-relaxed">
            EcoWare Solutions helps wholesalers, restaurants, and eco-conscious
            brands switch to sustainable disposable tableware with premium
            quality, scalable bulk supply, and custom branding.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition duration-300 text-center"
            >
              Get Quote
            </a>

            <a
              href="#products"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition duration-300 text-center"
            >
              View Products
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=900"
            alt="Eco-friendly tableware"
            className="rounded-2xl shadow-2xl w-full max-w-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;