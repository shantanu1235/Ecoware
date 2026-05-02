import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbr";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Products from "./components/Products";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/ConteatUs";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      {/* Navbar Har Page Par Dikhega */}
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
              <About />
              <Products />
              <Process />
              <Testimonials />
              <ContactUs />
            </>
          }
        />

        {/* Separate Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/process" element={<Process />} />
        <Route path="/features" element={<Features />} />
        <Route path="/reviews" element={<Testimonials />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      {/* Footer Har Page Par Dikhega */}
      <Footer />
    </>
  );
}

export default App;