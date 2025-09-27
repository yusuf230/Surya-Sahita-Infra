import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Slider images
  const sliderImages = [
    "https://images.unsplash.com/photo-1633363961301-4f100a78e92d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1600&q=80",
    "https://images.pexels.com/photos/1937325/pexels-photo-1937325.jpeg?w=1600&q=80", // Road
    "https://images.pexels.com/photos/811034/pexels-photo-811034.jpeg?w=1600&q=80",
    "https://images.unsplash.com/photo-1542242476-5a3565835a38?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1600&q=100",
  ];

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Surya Sahita Logo" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-lg font-semibold">
                Surya Sahita Infra Projects Pvt Ltd
              </h1>
              <p className="text-xs text-gray-500">Roads • Highways • Bridges</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 items-center text-sm text-gray-700">
            <a href="#about" className="hover:text-yellow-600">About</a>
            <a href="#services" className="hover:text-yellow-600">Services</a>
            <a href="#projects" className="hover:text-yellow-600">Projects</a>
            <a href="#contact" className="hover:text-yellow-600">Contact</a>
            <a href="#contact" className="bg-yellow-500 text-white px-4 py-2 rounded">Get a Quote</a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded border" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <nav className="flex flex-col p-4 space-y-2 text-sm">
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <a href="#contact" className="bg-yellow-500 text-white px-4 py-2 rounded text-center" onClick={() => setMenuOpen(false)}>Get a Quote</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section with Slider */}
      <section className="relative h-[70vh] text-center text-white">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
          className="h-full"
        >
          {sliderImages.map((img, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative h-[70vh] flex items-center justify-center text-center"
                style={{
                  backgroundImage: `url(${img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
               <div className="absolute inset-0 bg-black bg-opacity-60"></div>
<div className="absolute bottom-0 w-full z-10 max-w-2xl px-4 mx-auto">
  <h2 className="text-3xl md:text-5xl font-bold">
    Building Roads, Highways & Bridges That Connect the Future
  </h2>
  <p className="mt-4 text-lg">
    Trusted partner in infrastructure development with a focus on quality, safety, and timely delivery.
  </p>
                  {/* <a href="#contact" className="mt-6 inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded font-medium">
                    Get a Quote
                  </a> */}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">About Us</h3>
        <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
          Surya Sahita Infra Projects Pvt Ltd specializes in large-scale civil engineering projects with a strong focus on <span className="font-semibold">road construction, highway development, and bridge infrastructure</span>. Our experienced team ensures every project meets global quality and safety standards while delivering on time.
        </p>
      </section>

      {/* Achievements Section */}
      <section className="bg-yellow-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-4xl font-bold text-yellow-600">100+</h3>
            <p className="mt-2 text-gray-700">Kilometers of Highways Completed</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-yellow-600">50+</h3>
            <p className="mt-2 text-gray-700">Road Projects Delivered</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-yellow-600">10+</h3>
            <p className="mt-2 text-gray-700">Bridges Constructed</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-10">Our Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white shadow rounded">
            <h4 className="font-semibold mb-2">Road Construction</h4>
            <p>Asphalt, concrete, and smart road technologies for urban and rural development.</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <h4 className="font-semibold mb-2">Highway Development</h4>
            <p>Expressways, national highways, tollways — executed with precision and safety.</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <h4 className="font-semibold mb-2">Bridge Engineering</h4>
            <p>Design and construction of durable bridges for all terrains.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-10">Our Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white shadow rounded overflow-hidden">
            <img src=
            "https://images.pexels.com/photos/1096793/pexels-photo-1096793.jpeg"
           
             alt="Highway" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">Golden Highway Corridor</h4>
              <p className="text-sm text-gray-600">120 km expressway completed in record time, boosting trade and connectivity.</p>
            </div>
          </div>
          <div className="bg-white shadow rounded overflow-hidden">
            <img src=
            "https://images.pexels.com/photos/34036557/pexels-photo-34036557.jpeg?w=800&q=80"
            alt="Bridge" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">Riverlink Bridge</h4>
              <p className="text-sm text-gray-600">2.5 km bridge connecting two major cities across the river.</p>
            </div>
          </div>
          <div className="bg-white shadow rounded overflow-hidden">
            <img src=
            "https://images.pexels.com/photos/31603393/pexels-photo-31603393.jpeg?w=800&q=80"
            alt="Urban Road" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold">Urban Road Expansion</h4>
              <p className="text-sm text-gray-600">Widening and resurfacing of 60 km of city roads with modern drainage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-8">Why Choose Us</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-white shadow rounded">✔️ Quality & Safety Standards</div>
            <div className="p-6 bg-white shadow rounded">✔️ Timely Delivery</div>
            <div className="p-6 bg-white shadow rounded">✔️ Experienced Engineers</div>
            <div className="p-6 bg-white shadow rounded">✔️ Govt. Approved Projects</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-10">What Our Clients Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <blockquote className="bg-white p-6 shadow rounded">
            <p className="italic">“The new highway project was delivered before deadline — Surya Sahita set a new benchmark.”</p>
            <footer className="mt-4 text-sm text-gray-600">– Govt. Contractor</footer>
          </blockquote>
          <blockquote className="bg-white p-6 shadow rounded">
            <p className="italic">“Bridge construction was handled with precision and safety. Highly professional team.”</p>
            <footer className="mt-4 text-sm text-gray-600">– Infrastructure Client</footer>
          </blockquote>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-yellow-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
          <p className="mb-6 text-gray-700">
            📍 Mumbai, India <br />
            📞 +91-9876543210 <br />
            📧 info@suryasahita.com
          </p>

          <form action="https://formspree.io/f/mjkbnbzp" method="POST" className="grid grid-cols-1 gap-4 max-w-md mx-auto">
            <input type="text" name="name" placeholder="Your Name" required className="p-3 border rounded" />
            <input type="email" name="email" placeholder="Your Email" required className="p-3 border rounded" />
            <textarea name="message" placeholder="Your Message" required className="p-3 border rounded" rows="4"></textarea>
            <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div>
            <h4 className="font-bold text-white mb-2">Surya Sahita Infra Projects Pvt Ltd</h4>
            <p className="text-sm">Building Roads, Highways & Bridges with trust and quality.</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><a href="#about" className="hover:text-yellow-500">About</a></li>
              <li><a href="#services" className="hover:text-yellow-500">Services</a></li>
              <li><a href="#projects" className="hover:text-yellow-500">Projects</a></li>
              <li><a href="#contact" className="hover:text-yellow-500">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Follow Us</h4>
            <p className="text-sm">LinkedIn | Facebook | Twitter</p>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Surya Sahita Infra Projects Pvt Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
