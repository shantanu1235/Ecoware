import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your inquiry has been submitted.");
    setFormData({
      name: "",
      email: "",
      company: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold uppercase tracking-widest mb-2">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Let’s Grow Sustainably Together
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Looking for bulk biodegradable tableware or custom branding?
            Send us your requirements and our team will contact you shortly.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* Left Info */}
          <div className="bg-green-700 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="text-green-200" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-green-100">sales@ecoware.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-green-200" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-green-100">+91-9876543210</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-green-200" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-green-100">
                    Lucknow, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-green-100 leading-relaxed">
                We supply restaurants, wholesalers, retailers, and eco-conscious
                brands worldwide with premium sustainable packaging solutions.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your requirement..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition flex justify-center items-center gap-2"
              >
                Send Inquiry <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;